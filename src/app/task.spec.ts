import { TestBed } from '@angular/core/testing';

import { Task } from './task';
import { CommentItem } from './comment.models';

describe('Task', () => {
  let service: Task;
  const storageKey = 'test-comments';

  beforeEach(() => {
    window.localStorage.removeItem(storageKey);
  });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Task);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save and load comments from storage', () => {
    const comments: CommentItem[] = [
      {
        postId: 1,
        id: 501,
        name: 'Valery',
        email: 'valery@example.com',
        body: 'Prueba',
      },
    ];

    service.saveComments(storageKey, comments);

    const loadedComments = service.loadComments(storageKey);

    expect(loadedComments).toEqual(comments);
  });
});
