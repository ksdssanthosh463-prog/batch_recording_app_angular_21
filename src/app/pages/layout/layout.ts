import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BatchMaster } from '../batch-master/batch-master';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit{
loginData:any;
  ngOnInit(): void {
    const localData=localStorage.getItem('user');
    if(localData){
    this.loginData=JSON.parse(localData);

    }
  }
logout(){
  localStorage.removeItem('user');
  window.location.href='/login';
}
}
