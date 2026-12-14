import { HttpClient } from '@angular/common/http';
import { inject, Injectable, } from '@angular/core';
import { User } from '../interface/user';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    //destination, adresse
    userURL:string = "http://localhost:3000/users";

//livreur    
    private httpClient = inject(HttpClient);

//récupérat° liste utilisateurs depuis backend

    getAllUsers(){
        return this.httpClient.get<User[]>(this.userURL);
    }

// création utilisateur vers backend    

    addUser(usrObj:any){
        return this.httpClient.post(this.userURL, usrObj);
    }

//récupérer un Utilisateur donné par son ID
    getUserById(id:string){
        return this.httpClient.get(this.userURL + "/" + id )
        // return this.httpClient.get(`${this.userURL}/${id}`)             =>  (écriture alternative)
    }

// supprimmer utilisateur
    deleteUser(id:string){
        return this.httpClient.delete(this.userURL + "/" + id )
    }


// Modification utilisateur
    updateUser(usrObj:any){
        return this.httpClient.put(this.userURL + "/" + usrObj.id, usrObj )
    }   
    
//se connecter avec vrai DataBase et BackEnd
    // signin(signinData:{email:string, pwd:string}){
    //     return this.httpClient.post(this.userURL + "/login" , signinData);
    // }

//connexion avec json server
    signin(signinData:{email:string, pwd:string}){
        return this.httpClient.get(this.userURL, {
            params:{
            email: signinData.email,
            pwd: signinData.pwd
        }
        });
    }
}


