import { ChangeDetectionStrategy, Component, inject, signal, } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { Product } from '../../interface/product';

@Component({
  imports: [],
  selector: 'app-products-table',
  styleUrl: './products-table.css',
  templateUrl: './products-table.html',
  changeDetection: ChangeDetectionStrategy.Default
})
export class ProductsTable {

  x:number = 10

  // constructor(private router:Router){}    (ancienne methode)
  private router = inject(Router);
  private productService = inject(ProductService)

  isConnected:boolean =true
 
  productsTab = signal<Product[]>([]);

  ngOnInit(){
    // this.productsTab =JSON.parse(localStorage.getItem('productsList') || '[]');
    this.loadProducts()
  }

  loadProducts(){
    this.productService.getAllProducts().subscribe({
      next: (res:any) =>{
        console.log("reponse :", res);
        
        this.productsTab.set(res) ;
        console.log(this.productsTab);
      },
      error : (err) => {
        console.log(err);
        alert("erreur");
      }
    })
    
    
  }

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

    this.router.navigate(["/detail-products", id])
  }

  goToEdit(id:any){
        this.router.navigate(["/edit-products", id])
    
  }

  deleteProduct(id:string){
    this.productService.deleteProduct(id).subscribe({
       next: (res:any) =>{
        
        this.loadProducts();
        alert("succès suppression produit");
      },
      error : (err) => {
        console.log(err);
        alert("erreur suppression produit");
      }
    })
  }
}
