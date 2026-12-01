import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { About } from './components/about/about';
import { Cart } from './components/cart/cart';
import { Contact } from './components/contact/contact';
import { SignIn } from './components/sign-in/sign-in';
import { Signup } from './components/sign-up/sign-up';
import { AddProducts } from './components/add-products/add-products';
import { Admin } from './components/admin/admin';
import { DetailProducts } from './components/detail-products/detail-products';

export const routes: Routes = [
    {path: "", component:Home},
    {path: "products", component:Products},
    {path: "about", component:About},
    {path: "products", component:Products},
    {path: "cart", component:Cart},
    {path: "contact", component:Contact},
    {path: "sign-in", component:SignIn},
    {path: "sign-up", component:Signup},
    {path: "add-products", component:AddProducts},
    {path: "admin", component:Admin},
    {path: "detail-products", component:DetailProducts},
    {path: "edit-products", component:AddProducts},

];
