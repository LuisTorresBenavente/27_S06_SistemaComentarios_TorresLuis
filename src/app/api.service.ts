import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CommentItem, NewCommentPayload } from './comment.models';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/comments';

  constructor(private readonly http: HttpClient) {}

  getComments(): Observable<CommentItem[]> {
    return this.http.get<CommentItem[]>(this.apiUrl);
  }

  createComment(payload: NewCommentPayload): Observable<CommentItem> {
    return this.http.post<CommentItem>(this.apiUrl, payload);
  }
}