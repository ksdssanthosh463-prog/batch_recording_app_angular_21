import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  http=inject(HttpClient);
  router=inject(Router)
loginDetails={
  email:'',
  password:''
}
constructor(){}
loginForm(){
this.http.post("https://feestracking.freeprojectapi.com/api/BatchUser/login",this.loginDetails).subscribe({
  next:(res:any)=>{
   localStorage.setItem('user',JSON.stringify(res.data));
   this.router.navigate(['/dashboard']);
  },
  error:(err:any)=>{
    alert('Invalid User')

  }
});
this.loginDetails={
   email:'',
  password:''
}
}
}
