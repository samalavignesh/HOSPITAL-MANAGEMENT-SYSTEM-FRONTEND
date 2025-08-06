import { Component } from '@angular/core';
import { DoctorLogin } from '../models/Doctor';
import { DoctorService } from '../services/doctor.service';
import { FormGroup,FormBuilder } from '@angular/forms'
import { Router } from '@angular/router';


@Component({
  selector: 'app-doctorlogin',
  standalone: false,
  templateUrl: './doctorlogin.component.html',
  styleUrl: './doctorlogin.component.css'
})
export class DoctorloginComponent {

  doctorLoginForm!:FormGroup
  constructor(private fb:FormBuilder,private dService:DoctorService,private router: Router) {

    this.doctorLoginForm = this.fb.group({
      email:[''],
      password:['']
      
    });

  }

  handleDoctorLogin(){

    console.log("IN the doctor login method....");
    
    let dmail = this.doctorLoginForm.get(['email'])?.value;
    let dpassword = this.doctorLoginForm.get(['password'])?.value;

    let loginObj = new DoctorLogin(dmail,dpassword)

    console.log("The data to be sent is ",loginObj);

    console.log("The data to send is ",loginObj);
    
    
    
    this.dService.doctorLogin(loginObj).subscribe({
      next : (data) => {
        alert("Succesfully completed the login call");
        console.log("Succesfully returned from the doctorlogin backend...",data);
        
        console.log(data);
        if(data==0)
        {
          alert("doctor does not exist");
        }
        else if (data==-1)
        {
          alert("invalid credentials ")
        }
        else{
        // this.router.navigate(['/dashboard'])
        window.location.href='/';

      localStorage.setItem('docid',data.toString());
      localStorage.setItem('dmail',dmail);
      localStorage.setItem('role','doctor');
      // localStorage.setItem('name','')
      localStorage.setItem('logged','true')
        }

      },
      error : (err) => {console.log(err)},
      complete : ()=> {console.log("Completed the doctor login");}
    })

    
  }

}
