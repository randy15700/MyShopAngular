import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { User } from '../../interface/user';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-users-table',
  styleUrl: './users-table.css',
  templateUrl: './users-table.html',
})
export class UsersTable {

 private router = inject(Router); //pour nouvelles version d'angular
 private userService = inject(UserService)
 
 
 
isConnected:boolean=true;
 
//declarer un tableau ds ts
usersTab = signal<User[]>([]);
editID :string | null=null 

//  display(id:any){
//   this.router.navigate(["/productInfo"]);
 
// }
ngOnInit(){
    // this.productsTab =JSON.parse(localStorage.getItem('productsList') || '[]');
    this.loadUsers()
  }

  loadUsers(){
    this.userService.getAllUsers().subscribe({
      next: (res:any) =>{
        console.log("reponse :", res);
        
        this.usersTab.set(res) ;
        console.log(this.usersTab);
      },
      error : (err) => {
        console.log(err);
        alert("erreur");
      }
    })
        
  }

  save(userObj:User){
    this.userService.updateUser(userObj).subscribe({
      next: (res:any) =>{
        console.log("reponse :", res);
        
        this.usersTab.set(res) ;
        this.editID=null
        console.log(this.usersTab);
        alert("modif user succes");
      },
      error : (err) => {
        console.log(err);
        alert("erreur modif user");
      }
    })
  }
 
goToEdit(id:any){
  this.router.navigate(["/editUsers"]);
}
deleteproduct(id:any){
  console.log("produit supprimé!");
 
}
 
 
}

