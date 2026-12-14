import { SignIn } from './../components/sign-in/sign-in';
import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    connectedUser = signal<any>(
        JSON.parse(localStorage.getItem('connectedUser') || 'null')
    );

        // connexion
SigninAuth(user:any){
    localStorage.setItem('connectedUser', JSON.stringify(user));
//actualiser le signal
    this.connectedUser.set(user);
}

logoutAuth(){
    localStorage.removeItem('connectedUser');
    this.connectedUser.set(null)
}

}
