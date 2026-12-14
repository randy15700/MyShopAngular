import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { AvisCard } from '../avis-card/avis-card';
import { Reviews } from '../reviews/reviews';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { CartService } from '../../services/cart-service';

@Component({
  imports: [Reviews],
  selector: 'app-detail-products',
  styleUrl: './detail-products.css',
  templateUrl: './detail-products.html',
})
export class DetailProducts {
  private activatedRoute = inject(ActivatedRoute)
  private productService = inject(ProductService)
  private cdr = inject(ChangeDetectorRef)  
  private cartService = inject(CartService)
  productID:any;
  products:any[]=[];
  product:any={};

  ngOnInit(){
    this.productID = this.activatedRoute.snapshot.paramMap.get('id')
    console.log("product ID :", this.productID);
    
    this.productService.getProductById(this.productID).subscribe({
    next : (res:any) => {
      console.log(res);
      this.product = res;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.log(err);
      alert("erreur récup produit")
      
    },
    
  })
  }

  addToCart(productObj:any){
    this.cartService.addToCart()
  }
  

}
