import { Component,inject,input , output} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { registerCreds, User } from '../../../types/user';
import { AccountService } from '../../../core/services/account-service';

@Component({
  imports: [FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  protected accountService =inject(AccountService);
  cancelRegister = output<boolean>();
  protected creds = {} as registerCreds;
  register(){
      this.accountService.register(this.creds).subscribe({
        next: response=>{
          console.log(response);
          this.cancel();
        },
        error : err=>console.log(err)
  })
  }
  cancel(){
    this.cancelRegister.emit(false);
  }
}
