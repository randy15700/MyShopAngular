import { CartService } from './../../services/cart-service';
import { AuthService } from './../../services/auth-service';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  // changeDetection: ChangeDetectionStrategy.Default
})
export class Header {

  private router = inject(Router)
  AuthService = inject(AuthService)
  CartService = inject(CartService)


 
  logout(){
    
    this.AuthService.logoutAuth();
    this.router.navigate(["/sign-in"]);
  }
}
