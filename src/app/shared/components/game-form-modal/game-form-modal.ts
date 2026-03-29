import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { GenreService } from '../../../core/services/genre.service';
import { Genre } from '../../../core/interfaces/genre.interface';
import { MatIcon } from "@angular/material/icon";
import { Game } from '../../../core/interfaces/game.interface';
@Component({
  selector: 'app-game-form-modal',
  imports: [ReactiveFormsModule, CommonModule, MatIcon],
  templateUrl: './game-form-modal.html',
  styleUrl: './game-form-modal.scss',
})
export class GameFormModal implements OnInit {
  private dialogRef = inject(DialogRef);
  private genreService = inject(GenreService);

  public data = inject<{ mode: string, formValues: any }>(DIALOG_DATA);

  genresList: Genre[] = [];
  statusOptions = ["BACKLOG", "PLAYING", "COMPLETED", "ABANDONED"];
  ratingOptions = Array.from({ length: 10 }, (_, i) => i + 1);
  mode: string = 'create'

  gameForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    developer: new FormControl('', [Validators.required]),
    platform: new FormControl('', [Validators.required]),
    coverUrl: new FormControl('', [Validators.required]),
    price: new FormControl('', [Validators.required]),
    rating: new FormControl<number | null>(null, [Validators.required]),
    status: new FormControl(null, [Validators.required]),
    review: new FormControl('', [Validators.required]),
    genres: new FormControl<string[]>([], [Validators.required]),
  });
  ngOnInit() {
    this.mode = this.data?.mode;

    this.genreService.getGenres().subscribe(genres => {
      this.genresList = genres;

      if (this.data?.mode === 'edit' && this.data.formValues) {
        const values = { ...this.data.formValues };

        if (Array.isArray(values.genres)) {
          values.genres = values.genres.map((g: any) =>
            typeof g === 'object' ? g.name : g
          );
        }

        this.gameForm.patchValue(values);
      }
    });
  }


  saveForm() {
    if (this.gameForm.valid) {
      const body = {
        ...this.data.formValues,
        ...this.gameForm.value,
        price: Number(String(this.gameForm.value.price).replace(',', '.'))
      } as Game;

      this.dialogRef.close(body);
    }
  }

  closeModal() {
    this.dialogRef.close();
  }
}