import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { ListadoInput } from './listado-input';

describe('ListadoInput', () => {
  let component: ListadoInput;
  let fixture: ComponentFixture<ListadoInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [ListadoInput],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
