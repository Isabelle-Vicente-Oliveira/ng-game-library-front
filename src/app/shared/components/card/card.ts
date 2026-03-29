import { Component, input, computed } from '@angular/core';
import { Platform } from "../platform/platform";
import { Game } from '../../../core/interfaces/game.interface';
import { CurrencyPipe } from '@angular/common';
import { Rating } from "../rating/rating";

@Component({
  selector: 'app-card',
  imports: [Platform, CurrencyPipe, Rating],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  game = input.required<Game>();

}
