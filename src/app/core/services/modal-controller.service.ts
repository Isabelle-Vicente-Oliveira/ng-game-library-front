import { inject, Injectable } from '@angular/core';
import { GameFormModal } from '../../shared/components/game-form-modal/game-form-modal';
import { Dialog } from '@angular/cdk/dialog';
import { Game, GameFormModalData } from '../interfaces/game.interface';
import { GenreFormModal } from '../../shared/components/genre-form-modal/genre-form-modal';
import { Genre } from '../interfaces/genre.interface';

@Injectable({
    providedIn: 'root',
})
export class ModalControllerService {
    private readonly modalSizeOptions = {
        maxWidth: '60rem',
        width: '95%',
    };

    private readonly _dialog = inject(Dialog);

    openNewGameModal() {
        return this._dialog.open<Game>(GameFormModal, {
            ...this.modalSizeOptions,
            disableClose: false,
            data: {
                mode: 'create',
                formValues: {

                },
            },
        });
    }

    openEditGameModal(formValues: Game) {
        return this._dialog.open<Game, GameFormModalData>(GameFormModal, {
            ...this.modalSizeOptions,
            disableClose: false,
            data: {
                mode: 'edit',
                formValues,
            },
        });
    }


    openNewGenreModal() {
        return this._dialog.open<Genre>(GenreFormModal, {
            ...this.modalSizeOptions,
            disableClose: false,
            data: {
                mode: 'create',
                formValues: {

                },
            },
        });
    }

}
