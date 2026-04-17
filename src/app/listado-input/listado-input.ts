import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommentFormValue } from '../comment.models';

@Component({
  selector: 'app-listado-input',
  standalone: false,
  templateUrl: './listado-input.html',
  styleUrl: './listado-input.css',
})
export class ListadoInput {
  @Input() public form: CommentFormValue = {
    name: '',
    email: '',
    comment: '',
  };

  @Input() public isEditing = false;
  @Input() public submitLabel = 'Agregar';

  @Output() public submitted = new EventEmitter<CommentFormValue>();
  @Output() public cancelled = new EventEmitter<void>();

  public submit(): void {
    this.submitted.emit({ ...this.form });
  }

  public cancel(): void {
    this.cancelled.emit();
  }
}
