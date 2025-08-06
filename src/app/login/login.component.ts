import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserData, userLogin } from '../models/Patient';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!: FormGroup;
  userdata?: UserData;
  loggedinUser?:any
 
  constructor(
    private fb: FormBuilder,
    private service: PatientService,
    private router: Router
  ) {
 
 
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
 
 
  loginUser() {
 
    if (this.loginForm.invalid) {
      console.log("Form Invalid");
      return;
    }
 
    const credentials = this.loginForm.value as userLogin;
    console.log("Credientitals are ", credentials);
 
    this.service.loginUser(credentials).subscribe({
      next: (data) => {
        console.log("returned from backend", data);
        console.log(data);
        if(data==0)
        {
          alert('User does not exist')
        }
        else if(data==-1)
        {
          alert("Invalid Credentials")
        }
        
      else{
        window.location.href='/';
        let suerid = this.loginForm.get(['email'])?.value;

        localStorage.setItem('mailid',suerid);
        localStorage.setItem('logged','true');
        localStorage.setItem('role','patient');
        localStorage.setItem('usid',data.toString());
      }
      
      },
      error: (err) => {
        console.log(err);
 
      }
    })
 
  }
}