import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenreFormModal } from './genre-form-modal';

describe('GenreFormModal', () => {
  let component: GenreFormModal;
  let fixture: ComponentFixture<GenreFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenreFormModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenreFormModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
