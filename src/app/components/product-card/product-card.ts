import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [CurrencyPipe, TitleCasePipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

private router = inject(Router)

  @Input() obj:any;

  @Output() deleteProd = new EventEmitter;


 delete(id:any){
  this.deleteProd.emit(id);
 }

  display(id:any){
    this.router.navigate(["/detail-products", id]);
  }

}
