import { Component } from '@angular/core';
import { AvisCard } from '../avis-card/avis-card';

@Component({
  imports: [AvisCard],
  selector: 'app-detail-products',
  styleUrl: './detail-products.css',
  templateUrl: './detail-products.html',
})
export class DetailProducts {
  avisTab:any[]=[
    {
      _id:1, name: "Randy", stars: "★★★★★", com: "Très bonne qualité, je recommande ! Le tissu est agréable.", date: "20/11/2026"

    },
    {
      _id:1, name: "", stars: "", com: "", date: ""

    },
    {
      _id:1, name: "", stars: "", com: "", date: ""
    }
  ]
}
