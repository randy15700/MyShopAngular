import { HttpClient } from '@angular/common/http';
import { inject, Injectable, } from '@angular/core';
import { Product } from '../interface/product';
import { filter, map } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

//destination, adresse
    productURL:string = "http://localhost:3000/products";

//livreur    
    private httpClient = inject(HttpClient);

//récupérat° liste produits depuis backend

    // getAllProducts(){
    //     return this.httpClient.get<Product[]>(this.productURL).pipe(
    //         map( products =>
    //             products.map( product =>{
    //                 //modifier les éléments de la liste
    //                 // product.name = product.name.toUpperCase();
    //                 // return product;
    //             })
    //         )
    //     );
    // }
    getAllProducts(){
        return this.httpClient.get<Product[]>(this.productURL).pipe(
            // filter(product => product.stock >0),
            map( products =>
                products.map( product =>({
                    ...product,
                    priceWithTaxes : product.price * 1.19,
                    isAvailable : product.stock > 0,

                })
            )
        ));
    }

// envoi produit vers backend    

    addProduct(productObj:Product){
        return this.httpClient.post(this.productURL, productObj);
    }

//récupérer un produit donné par son ID
    getProductById(id:string){
        return this.httpClient.get(this.productURL + "/" + id )
        // return this.httpClient.get(`${this.productURL}/${id}`)             =>  (écriture alternative)
    }

// supprimmer produit
    deleteProduct(id:string){
        return this.httpClient.delete(this.productURL + "/" + id )
    }


// Modification produit
    updateProduct(productObj:Product){
        return this.httpClient.put(this.productURL + "/" + productObj.id, productObj )
    }    
}
