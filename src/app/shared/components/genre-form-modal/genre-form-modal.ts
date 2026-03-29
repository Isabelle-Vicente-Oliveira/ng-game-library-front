import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Genre } from '../../../core/interfaces/genre.interface';

@Component({
  selector: 'app-genre-form-modal',
  imports: [ReactiveFormsModule, CommonModule, MatIcon],
  templateUrl: './genre-form-modal.html',
  styleUrl: './genre-form-modal.scss',
})
export class GenreFormModal implements OnInit {
  private dialogRef = inject(DialogRef);
  public data = inject<{ mode: string, formValues: { name: string } }>(DIALOG_DATA);
  mode: string = 'create'

  genreForm = new FormGroup({
    name: new FormControl('', [Validators.required])
  })


  ngOnInit() {
    this.mode = this.data?.mode;

    if (this.data?.mode === 'edit' && this.data.formValues) {
      const values = { ...this.data.formValues };
      this.genreForm.patchValue(values);
    }
  }



  saveForm() {
    if (this.genreForm.valid) {
      const body = {
        ...this.genreForm.value,
      } as Genre;

      this.dialogRef.close(body);
    }
  }

  closeModal() {
    this.dialogRef.close();
  }
}
