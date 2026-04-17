import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { App } from './app';
import { ApiService } from './api.service';
import { ListadoInput } from './listado-input/listado-input';
import { ListadoList } from './listado-list/listado-list';
import { Task } from './task';

describe('App', () => {
  const apiServiceMock = {
    getComments: vi.fn().mockReturnValue(
      of([
        {
          postId: 1,
          id: 1,
          name: 'Ana',
          body: 'Comentario de prueba',
        },
      ]),
    ),
    createComment: vi.fn().mockReturnValue(
      of({
        postId: 1,
        id: 101,
        name: 'Ana',
        body: 'Comentario de prueba',
      }),
    ),
  };

  const taskMock = {
    hasComments: vi.fn().mockReturnValue(false),
    loadComments: vi.fn().mockReturnValue([]),
    saveComments: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, RouterModule.forRoot([])],
      declarations: [App, ListadoInput, ListadoList],
      providers: [
        { provide: ApiService, useValue: apiServiceMock },
        { provide: Task, useValue: taskMock },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render comment system title', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Sistema de comentarios');
  });
});
