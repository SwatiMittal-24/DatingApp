import { Service } from '@angular/core';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { signal } from '@angular/core';
import { loginCreds, registerCreds, User } from '../../types/user';
import { tap } from 'rxjs';
@Service()
export class AccountService {
    private http = inject(HttpClient);
    currentUser = signal<User|null>(null);
    baseUrl = "https://localhost:5001/api/";
    register(creds:registerCreds){
        return this.http.post<User>(this.baseUrl+"account/register",creds).pipe(
            tap(
                user=>{
                    this.setCurrentUser(user);
                }
            )
        )
    }
    login(creds:loginCreds){
        return this.http.post<User>(this.baseUrl+"account/login",creds).pipe(
            tap(user=>{
                this.setCurrentUser(user);
            })
        );
    }
    setCurrentUser(user:User){
        localStorage.setItem('user',JSON.stringify(user));
        if(user)this.currentUser.set(user);
    }
    logout(){
        localStorage.removeItem('user');
        this.currentUser.set(null);
    }
}
