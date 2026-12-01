import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-products-table',
  styleUrl: './products-table.css',
  templateUrl: './products-table.html',
})
export class ProductsTable {

  x:number = 10

  // constructor(private router:Router){}    (ancienne methode)
  private router = inject(Router);

  isConnected:boolean =true

  productsTab:any[]=[
    {
      _id:1, name: "Produit 1", description: " Description du produit 1", price: 10

    },
    {
      _id:2, name: "Produit 2", description: " Description du produit 2", price: 20

    },
    {
      _id:3, name: "Produit 3", description: " Description du produit 3", price: 30

    },
    {
      _id:4, name: "Produit 4", description: " Description du produit 4", price: 40

    },
  ]

  getPriceStyle(Price:number){
    if (Price<= 10) {
      return {color : 'blue'}
    } else if (Price<= 25){
      return {color : 'green'}
    } else {
      return {color : 'red'}
    }
  }

  display(id:any){

    this.router.navigate(["/detail-products"])
  }

  goToEdit(id:any){
        this.router.navigate(["/edit-products"])
    
  }

  deleteProduct(id:any){
    
  }
}
