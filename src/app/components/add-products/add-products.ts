import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  imports: [FormsModule],
  selector: 'app-add-products',
  styleUrl: './add-products.css',
  templateUrl: './add-products.html',
  changeDetection: ChangeDetectionStrategy.Default
})
export class AddProducts {
  private activatedRoute = inject(ActivatedRoute)
  private productService = inject(ProductService)
  private cdr = inject(ChangeDetectorRef)
  products:any[]=[];
  product:any={};
  productID:any;

  ngOnInit(){
    //récupérer ID de la route actuelle
  this.productID = this.activatedRoute.snapshot.paramMap.get('id')
  //   console.log("product ID :", this.productID);

     // récupérer les infos du produit avec son ID
  this.productService.getProductById(this.productID).subscribe({
    next : (res:any) => {
      console.log(res);
      this.product = res;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.log(err);
      alert("erreur modif produit")
      
    },
    
  })

  // if (this.productID) {
  //   this.product =this.products.find((elt:any) => elt._id == this.productID);
  // } 
  }

  addOrEditProduct(productForm:NgForm){
    if (this.productID) {

      this.productService.updateProduct(this.product).subscribe({
        next :(res:any) => {
          alert("produit modifié avec succès!")
        },
        error: (err) => {
      console.log(err);
      alert("erreur modif produit")
      
    },
        
      })
    }

    else{
  // Ajouter le nouveau produit
console.log("hello");

        //appel du service
        this.productService.addProduct(productForm.value).subscribe({
          next: (res:any) => {
            alert("produit ajouté avec succès!")
            productForm.resetForm()
          },
          error: (err) =>{
            console.log(err);
            alert("erreur ajout produit")
          }
        });



    // this.product._id = Date.now();
    // this.products.push(this.product);
    // localStorage.setItem("productsList", JSON.stringify(this.products));
    // alert("Produit ajouté!");
    // productForm.resetForm();
    }
        

  }
}