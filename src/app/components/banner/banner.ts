import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-banner',
  styleUrl: './banner.css',
  templateUrl: './banner.html',
})
export class Banner {
  titre :string = "Bienvenue sur notre boutique"

  y :boolean = true

  somme(a:number,b:number){
  return a+b
};
}