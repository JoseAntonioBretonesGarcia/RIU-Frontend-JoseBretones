import { Component, input, output } from '@angular/core';
import { Hero } from '../../../../interfaces/hero.interface';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PublisherBadge } from '../../../../components/publisher-badge/publisher-badge';

@Component({
  selector: 'app-hero-card',
  imports: [MatCardModule, MatButtonModule, MatIconModule, PublisherBadge],
  templateUrl: './hero-card.html',
  styleUrl: './hero-card.scss',
})
export class HeroCard {
  hero = input.required<Hero>();

  edit = output<Hero>();
  delete = output<Hero>();

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
