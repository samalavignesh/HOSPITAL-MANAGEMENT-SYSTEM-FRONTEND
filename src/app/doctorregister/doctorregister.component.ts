import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Doctor } from '../models/Doctor';
import { DoctorService } from '../services/doctor.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-doctorregister',
  standalone: false,
  templateUrl: './doctorregister.component.html',
  styleUrl: './doctorregister.component.css'
})
export class DoctorregisterComponent {


  doctorForm! : FormGroup

  constructor(private fb : FormBuilder,private dservice:DoctorService,private router: Router){
    this.doctorForm = this.fb.group({
      doctorname:[''],
      mail:[''],
      password:[''],
      phoneno:[''],
      domain:[''],
      experience:[''],
      degree:[''],
      address:['']
    });
  }
  
  AddingOrEditRecord(){

    let strdoctorname = this.doctorForm.get(['doctorname'])?.value;
    let strmail = this.doctorForm.get(['mail'])?.value;
    let strpassword = this.doctorForm.get(['password'])?.value;
    let intphoneno = this.doctorForm.get(['phoneno'])?.value;
    let strdomain = this.doctorForm.get(['domain'])?.value;
    let strexperience = this.doctorForm.get(['experience'])?.value;
    let strDegree = this.doctorForm.get(['degree'])?.value;
    console.log("The degree value is ",strDegree);
   
    let straddress= this.doctorForm.get(['address'])?.value;
   
    let docObj = new Doctor(strdoctorname,strmail,strpassword,intphoneno,strdomain,strexperience,strDegree,straddress);
   
    console.log("The data to be sending is ",docObj);
   
    this.dservice.addDoctorRecord(docObj).subscribe({
      next : (data) => {alert (data);
      this.router.navigate(['/doctorlogin'])
      },
      error : (err) => console.log("Error is:"+JSON.stringify(err)),
      complete : () => console.log("Adding a record is completed...")
    })
   
  

  }
}
