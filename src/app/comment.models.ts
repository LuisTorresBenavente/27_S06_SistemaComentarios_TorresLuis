export interface CommentFormValue {
  name: string;
  email: string;
  comment: string;
}

export interface CommentItem {
  postId: number;
  id: number;
  name: string;
  email?: string;
  body: string;
  createdAt?: string;
  isLocal?: boolean;
}

export interface NewCommentPayload {
  name: string;
  email: string;
  body: string;
  postId: number;
}