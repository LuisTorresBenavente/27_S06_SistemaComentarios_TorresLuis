import { Component, Input } from '@angular/core';
import { CommentItem } from '../comment.models';

import { EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-listado-list',
  standalone: false,
  templateUrl: './listado-list.html',
  styleUrl: './listado-list.css',
})
export class ListadoList {
  @Input() public comments: CommentItem[] = [];

  @Output() public editRequested = new EventEmitter<CommentItem>();
  @Output() public deleteRequested = new EventEmitter<CommentItem>();

  public requestEdit(comment: CommentItem): void {
    this.editRequested.emit(comment);
  }

  public requestDelete(comment: CommentItem): void {
    this.deleteRequested.emit(comment);
  }
}
