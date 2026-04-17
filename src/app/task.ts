import { Injectable } from '@angular/core';
import { CommentItem } from './comment.models';

@Injectable({
  providedIn: 'root',
})
export class Task {
  public hasComments(storageKey: string): boolean {
    if (!this.canUseStorage()) {
      return false;
    }

    return window.localStorage.getItem(storageKey) !== null;
  }

  public loadComments(storageKey: string): CommentItem[] {
    if (!this.canUseStorage()) {
      return [];
    }

    const storedComments = window.localStorage.getItem(storageKey);

    if (!storedComments) {
      return [];
    }

    try {
      return JSON.parse(storedComments) as CommentItem[];
    } catch {
      return [];
    }
  }

  public saveComments(storageKey: string, comments: CommentItem[]): void {
    if (!this.canUseStorage()) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(comments));
  }

  private canUseStorage(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }
}
