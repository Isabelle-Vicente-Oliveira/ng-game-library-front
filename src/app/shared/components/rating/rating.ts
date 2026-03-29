import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating',
  imports: [],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
})
export class Rating {
  value = input.required<number>();

  protected starsArray = computed(() => Array(5).fill(0));

  getFillAmount(index: number): string {
    const currentStarValue = (index + 1) * 2;
    const previousStarValue = index * 2;

    if (this.value() >= currentStarValue) {
      return '100%';
    } else if (this.value() > previousStarValue) {
      return '50%';
    } else {
      return '0%';
    }
  }
}

