import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-users-table',
  styleUrl: './users-table.css',
  templateUrl: './users-table.html',
})
export class UsersTable {

  private router = inject(Router); //pour nouvelles version d'angular
 
 
 
 
isConnected:boolean=true;
 
//declarer un tableau ds ts
usersTab:any[]=[
{
  _id:1, name:"Marion", email: "marion@gmail.com", role: "client"
},{
  _id:2, name:"Randy", email: "randy@gmail.com", role: "client"
},{
  _id:3, name:"Hugo", email: "hugo@gmail.com", role: "client"
},{
  _id:4, name:"Mélina", email: "melina@gmail.com", role: "client"
}
 
];
 
//  display(id:any){
//   this.router.navigate(["/productInfo"]);
 
// }
 
goToEdit(id:any){
  this.router.navigate(["/editUsers"]);
}
deleteproduct(id:any){
  console.log("produit supprimé!");
 
}
 
 
}

