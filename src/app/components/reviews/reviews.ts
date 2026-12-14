import { Component } from '@angular/core';
import { AvisCard } from '../avis-card/avis-card';
import { Review } from '../../interface/review';

@Component({
  imports: [AvisCard],
  selector: 'app-reviews',
  styleUrl: './reviews.css',
  templateUrl: './reviews.html',
})
export class Reviews {
  avisTab:Review []=[
    {
      _id:1, name: "Randy", stars: "★★★★★", com: "Très bonne qualité, je recommande ! Le tissu est agréable.", date: "20/11/2026"

    },
    {
      _id:1, name: "", stars: "", com: "", date: ""

    },
    {
      _id:1, name: "", stars: "", com: "", date: ""
    }
  ];

  onDeleteReview(id:any){
    alert("review card deleted with success! :" + id)
  }
}
