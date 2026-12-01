import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avis-card',
  styleUrl: './avis-card.css',
  templateUrl: './avis-card.html',
})
export class AvisCard {
  @Input() obj :any
}
