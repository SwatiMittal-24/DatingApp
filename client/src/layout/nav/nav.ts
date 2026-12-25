import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account-service';
import { ToastService } from '../../core/services/toast-service';
import { Component, inject, signal } from '@angular/core';
import { User } from '../../types/user';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink, RouterLinkActive],
  selector: 'app-nav',
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  protected creds: any = {};
  private toastService = inject(ToastService);
  protected accountService = inject(AccountService);
  private router = inject(Router);
  login(){
    this.accountService.login(this.creds).subscribe({
      next: ()=>{
        this.creds={};
       this.router.navigateByUrl('members');
        this.toastService.success("Logged In Successfully");
      } ,
      error:err=>{
        console.log(err);
         this.toastService.error(err.error);
      }
    }
    );
  }
  logout(){
    this.accountService.logout();
    this.router.navigateByUrl('/');
     this.toastService.success("Logged Out Successfully");
  }
}

