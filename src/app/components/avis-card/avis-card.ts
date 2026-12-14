import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avis-card',
  styleUrl: './avis-card.css',
  templateUrl: './avis-card.html',
})
export class AvisCard {
  @Input() obj :any;
  @Output() deleteReviewCard= new EventEmitter

  deleteReview(id:any){
    this.deleteReviewCard.emit(id);
  }
}
