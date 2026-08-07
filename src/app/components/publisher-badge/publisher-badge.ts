import { Component, input } from '@angular/core';
import { Publisher } from '../../interfaces/hero.interface';

@Component({
  selector: 'app-publisher-badge',
  imports: [],
  templateUrl: './publisher-badge.html',
  styleUrl: './publisher-badge.scss',
})
export class PublisherBadge {
  publisher = input.required<Publisher>();
  variant = input<'subtle' | 'solid'>('subtle');
}
