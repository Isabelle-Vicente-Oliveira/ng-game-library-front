import { Component, computed, inject } from '@angular/core';
import { Card } from "../card/card";
import { GameService } from '../../../core/services/game.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ModalControllerService } from '../../../core/services/modal-controller.service';
import { Game } from '../../../core/interfaces/game.interface';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-section-cards',
  imports: [Card],
  templateUrl: './section-cards.html',
  styleUrl: './section-cards.scss',
})
export class SectionCards {
  private gameService = inject(GameService);
  private toastService = inject(ToastService)

  private readonly modalControllerService = inject(ModalControllerService);


  games = toSignal(this.gameService.games$, { initialValue: [] });

  isEmpty = computed(() => this.games().length === 0);


  openEditGameModal(gameForm: Game) {
    const dialogRef = this.modalControllerService.openEditGameModal(gameForm);

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.gameService.updateGame(result).subscribe({
          next: (res) => {
            this.toastService.show('Atualização realizada com sucesso!', 'success');
          },
          error: (err) => {
            console.error('Erro:', err)
            this.toastService.show('Atualização realizada com sucesso!', 'error');

          }

        });
      }
    });
  }
}

