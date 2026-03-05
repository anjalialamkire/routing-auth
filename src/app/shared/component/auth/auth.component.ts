import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {

allReadyHasAccount : boolean =true
 @ViewChild('logInForm') logInForm !:NgForm

 @ViewChild('SignUpForm') SignUpForm !: NgForm
  constructor() { }

  ngOnInit(): void {
  }
    
  onLogin(){
    if(this.logInForm.valid){
     let userDetails = this.logInForm.value
     console.log(userDetails);
     
    }

  }

  onSignUp(){
    if(this.SignUpForm.valid){
      let userDetails = this.SignUpForm.value
      console.log(userDetails);
      
    }

  }
}
