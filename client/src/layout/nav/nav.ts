import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account-service';
import { Component, inject, signal } from '@angular/core';
import { User } from '../../types/user';

@Component({
  imports: [FormsModule],
  selector: 'app-nav',
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  protected creds: any = {};
  protected accountService = inject(AccountService);
  login(){
    this.accountService.login(this.creds).subscribe({
      next: result=>{
        this.creds={};
       console.log(result)
      } ,
      error:err=>alert(err.message)
    }
    );
  }
  logout(){
    this.accountService.logout();
  }
}

