import { Service, signal } from '@angular/core';
import { count } from 'rxjs';

@Service()
export class CartService {

// nbr produit dans panier    
    cartcount = signal(0)

// ajouter un produit au panier
    addToCart() {
        this.cartcount.update(count => count +1);
    }   
}
