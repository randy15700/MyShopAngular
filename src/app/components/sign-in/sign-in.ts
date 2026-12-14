import { AuthService } from './../../services/auth-service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-sign-in',
  styleUrl: './sign-in.css',
  templateUrl: './sign-in.html',
})
export class SignIn {
private formBuilder = inject(FormBuilder);
private router = inject(Router);
private userservice = inject(UserService);
private AuthService = inject(AuthService)

signinForm!:FormGroup;
errorMsg:string='';


ngOnInit(){
  this.signinForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    pwd: ['', Validators.required]
  })
}

  // methode avec appel au service
signin(){
   const signinFormValue = this.signinForm.value;
   console.log(signinFormValue);

  this.userservice.signin(signinFormValue).subscribe({
    next : (res:any) => {
      console.log(res);
      
      let userConnected = res[0];
      if(res.length>0) {

        const userConnected = res[0];

        this.AuthService.SigninAuth(userConnected);

        if (userConnected.role === "admin") {
          this.router.navigate(["/admin"]);
        }
        else{
          this.router.navigate(['']);
        }
      }
      else{
        this.errorMsg = "email ou mot de passe incorrect!"
      }
    },
    error: (err) => {
      console.log(err);
      alert("erreur connexion");
      
    },
  });
}



  //methode avec LS
// signin(){
//   const signinFormValue = this.signinForm.value;
//   console.log(signinFormValue);
  
//   // Récupération de la liste d'utilisateurs
//   const users = JSON.parse(localStorage.getItem('usersList') || "[]");
//   console.log(users);

//   let user = users.find((elt:any)=>
//     elt.email === signinFormValue.email && elt.pwd === signinFormValue.pwd
//   );
//   console.log(user);
  
//   if (user) {   
//     localStorage.setItem('connectedUser', JSON.stringify(user))
//     this.router.navigate(['']);
//   } else {
//     this.errorMsg = "Email ou Mot de passe incorrect";
//   }
  
// }
}
