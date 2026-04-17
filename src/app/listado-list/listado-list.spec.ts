import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoList } from './listado-list';
import { CommentItem } from '../comment.models';

describe('ListadoList', () => {
  let component: ListadoList;
  let fixture: ComponentFixture<ListadoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListadoList],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render an empty state by default', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Todavía no has agregado comentarios.');
  });

  it('should render rows when comments are provided', () => {
    const comments: CommentItem[] = [
      {
        postId: 1,
        id: 501,
        name: 'Valery',
        email: 'valery@example.com',
        body: 'Prueba',
      },
    ];

    component.comments = comments;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('tbody tr').length).toBe(1);
    expect(compiled.textContent).toContain('Valery');
  });
});
