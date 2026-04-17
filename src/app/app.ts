import { Component, OnInit } from '@angular/core';
import { ApiService } from './api.service';
import { CommentFormValue, CommentItem, NewCommentPayload } from './comment.models';
import { Task } from './task';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly storageKey = 'listado-user-comments';
  private apiComments: CommentItem[] = [];
  private localComments: CommentItem[] = [];
  public loading = true;
  public errorMessage = '';
  public successMessage = '';
  public editingCommentId: number | null = null;
  public editingIsLocal = false;
  public form: CommentFormValue = {
    name: '',
    email: '',
    comment: '',
  };
  public readonly todayLabel = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  constructor(
    private readonly apiService: ApiService,
    private readonly storageService: Task,
  ) {}

  ngOnInit(): void {
    this.localComments = this.storageService.loadComments(this.storageKey).map((comment) => ({
      ...comment,
      id: this.toLocalId(comment.id),
      isLocal: true,
    }));
    this.loadCommentsFromApi();
  }

  public get comments(): CommentItem[] {
    return [...this.localComments, ...this.apiComments];
  }

  public get commentCount(): number {
    return this.comments.length;
  }

  public get isEditing(): boolean {
    return this.editingCommentId !== null;
  }

  public get submitLabel(): string {
    return this.isEditing ? 'Actualizar' : 'Agregar';
  }

  public submitComment(formValue: CommentFormValue): void {
    const name = formValue.name.trim();
    const email = formValue.email.trim();
    const comment = formValue.comment.trim();

    if (!name || !email || !comment) {
      this.errorMessage = 'Completa nombre, correo y comentario para continuar.';
      this.successMessage = '';
      return;
    }

    const payload: NewCommentPayload = {
      name,
      email,
      body: comment,
      postId: 1,
    };

    if (this.isEditing && this.editingCommentId !== null) {
      const editedAt = new Date().toLocaleString('es-ES', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      if (this.editingIsLocal) {
        this.localComments = this.localComments.map((currentComment) =>
          currentComment.id === this.editingCommentId
            ? {
                ...currentComment,
                name,
                email,
                body: comment,
                createdAt: editedAt,
                isLocal: true,
              }
            : currentComment,
        );
      } else {
        this.apiComments = this.apiComments.map((currentComment) =>
          currentComment.id === this.editingCommentId
            ? {
                ...currentComment,
                name,
                email,
                body: comment,
                createdAt: editedAt,
                isLocal: false,
              }
            : currentComment,
        );
      }

      this.saveComments();
      this.resetFormState();
      this.successMessage = 'Comentario actualizado correctamente.';
      this.errorMessage = '';
      this.loading = false;
      return;
    }

    this.apiService.createComment(payload).subscribe({
      next: (createdComment) => {
        const newComment: CommentItem = {
          ...createdComment,
          id: this.getNextLocalId(),
          isLocal: true,
          createdAt: new Date().toLocaleString('es-ES', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
        };

        this.localComments = [newComment, ...this.localComments];
        this.saveComments();
        this.loading = false;
        this.resetFormState();
        this.errorMessage = '';
        this.successMessage = 'Comentario registrado correctamente.';
      },
      error: () => {
        this.errorMessage = 'No se pudo guardar el comentario.';
        this.successMessage = '';
        this.loading = false;
      },
    });
  }

  public startEdit(comment: CommentItem): void {
    this.editingCommentId = comment.id;
    this.editingIsLocal = Boolean(comment.isLocal);
    this.form = {
      name: comment.name,
      email: comment.email ?? '',
      comment: comment.body,
    };
    this.successMessage = '';
    this.errorMessage = '';
  }

  public deleteComment(commentId: number): void {
    if (this.editingIsLocal) {
      this.localComments = this.localComments.filter((comment) => comment.id !== commentId);
    } else {
      this.apiComments = this.apiComments.filter((comment) => comment.id !== commentId);
      this.localComments = this.localComments.filter((comment) => comment.id !== commentId);
    }

    if (this.editingCommentId === commentId) {
      this.resetFormState();
    }

    this.saveComments();
    this.successMessage = 'Comentario eliminado correctamente.';
    this.errorMessage = '';
    this.loading = false;
  }

  public cancelEdit(): void {
    this.resetFormState();
  }

  private loadCommentsFromApi(): void {
    this.loading = true;

    this.apiService.getComments().subscribe({
      next: (apiComments) => {
        this.apiComments = apiComments.map((comment) => ({
          ...comment,
          isLocal: false,
        }));
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No se pudieron cargar los comentarios de la API.';
      },
    });
  }

  private saveComments(): void {
    this.storageService.saveComments(this.storageKey, this.localComments);
  }

  private resetFormState(): void {
    this.editingCommentId = null;
    this.editingIsLocal = false;
    this.form = {
      name: '',
      email: '',
      comment: '',
    };
  }

  private getNextLocalId(): number {
    const highestLocalId = this.localComments.reduce((highest, comment) => Math.max(highest, comment.id), 500);
    return highestLocalId + 1;
  }

  private toLocalId(originalId: number): number {
    return originalId > 500 ? originalId : 500 + originalId;
  }
}
