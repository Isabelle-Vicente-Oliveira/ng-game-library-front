import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ModalControllerService } from '../../../core/services/modal-controller.service';
import { GameService } from '../../../core/services/game.service';
import { ToastService } from '../../../core/services/toast.service';
import { AuthService } from '../../../core/services/auth.service';
import { GenreService } from '../../../core/services/genre.service';

@Component({
  selector: 'app-section-search',
  imports: [MatIconModule],
  templateUrl: './section-search.html',
  styleUrl: './section-search.scss',
})
export class SectionSearch {
  public authService = inject(AuthService);

  readonly gameService = inject(GameService)
  readonly genreService = inject(GenreService)
  readonly toastService = inject(ToastService)
  private readonly modalControllerService = inject(ModalControllerService);

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;

    if (this.authService.isAdmin()) {
      this.authService.updateSearch(value);
    }
    else {
      this.gameService.updateSearch(value);
    }
  }


  openNewGameModal() {
    const dialogRef = this.modalControllerService.openNewGameModal();

    dialogRef.closed.subscribe((gameForm) => {
      if (gameForm) {
        this.gameService.createGame(gameForm).subscribe({
          next: (res) => {

            this.toastService.show('Jogo salvo realizada com sucesso!', 'success');
          },
          error: (err) => {
            this.toastService.show('Erro ao salvo jogo!', 'error');

          }
        })
      }
    })
  }

  openNewGenreModal() {
    const dialogRef = this.modalControllerService.openNewGenreModal();

    dialogRef.closed.subscribe((genreModal) => {
      if (genreModal) {
        this.genreService.createGenre(genreModal).subscribe({
          next: (res) => {

            this.toastService.show('Gênero salvo realizada com sucesso!', 'success');
          },
          error: (err) => {
            this.toastService.show('Erro ao salvo gênero!', 'error');

          }
        })
      }
    })
  }


}
