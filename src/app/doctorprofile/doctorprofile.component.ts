import { Component } from '@angular/core';
import { PatientService } from '../services/patient.service';
import { OnInit } from '../../../node_modules/@angular/core/index';
import { FormGroup,FormBuilder } from '@angular/forms';
import { User, UserData } from '../models/Patient';
import { Router } from '@angular/router';
import { Doctor } from '../models/Doctor';
import {DoctorService} from '../services/doctor.service'

@Component({
  selector: 'app-doctorprofile',
  standalone: false,
  templateUrl: './doctorprofile.component.html',
  styleUrl: './doctorprofile.component.css'
})
export class DoctorprofileComponent {

  constructor(private pfservice : DoctorService  ,private fb : FormBuilder,private router : Router){
    this.updateForm = this.fb.group({
        id:[''],
        name:[''],
        email:[''],
        phone:[''],
        password:[''],
        address:[''],
        degree:[''],
        domain:[''],
        experience:['']

    })
  }

  ngOnInit(){
    console.log("rendering the profile page ...");
    
      this.fetchUserDetails();

  }


  updateForm!:FormGroup
  bshowProfile=true
  docid:any

  email:any

  userObj !: Doctor

  

  fetchUserDetails(){

   let localmail = localStorage.getItem('dmail');
   let localdoctorid=localStorage.getItem('docid');
   
   console.log("the local mail is ",localmail);
   
    this.email=localmail
    this.docid=localdoctorid
    return this.pfservice.getUserData(this.docid).subscribe({
      next : (data) => {
          this.userObj=data;
          console.log(this.userObj);
          
      },
      error : (err) => {
        console.log("error is ",err);
        
      },
      complete : ()=> {
        console.log("call is completed ...");
        
      }

    })

  }


  handleUpdate(obj : Doctor){
    console.log("ENtered the whole update");

      this.bshowProfile=false
    
      this.updateForm.patchValue({

      id:obj.doctorid,
      name:obj.doctorname,
      email:obj.mail,
      degree:obj.degree,
      experience:obj.experience,
      phone:obj.phoneno,
      password:obj.password,
      address:obj.address,
      domain:obj.domain

    })

    console.log("The form data is ",this.updateForm);
    
  }

  handleUpdateSubmit(){


    let id = this.updateForm.get(['id'])?.value;
    let name = this.updateForm.get(['name'])?.value;
    let email = this.updateForm.get(['email'])?.value;
    let phone = this.updateForm.get(['phone'])?.value;
    let address = this.updateForm.get(['address'])?.value;
    let password = this.updateForm.get(['password'])?.value;
    let degree = this.updateForm.get(['degree'])?.value;
    let domain = this.updateForm.get(['domain'])?.value;
    let experience = this.updateForm.get(['experience'])?.value;
    

    let userObj2 = new Doctor( name, email,password, phone,domain,experience,degree, address);

    console.log("the sending data is ",userObj2);
    
    this.pfservice.editDoctorRecord(userObj2,id).subscribe({
      next : (data)=> {alert("Updated Succesfully");
      this.bshowProfile=true;
      window.location.reload();
    },
      error:(err) => {console.log(err);},
      complete : ()=> {console.log("Update call is completed...");
      }
    })
  }


  handleLogout()
  {
    localStorage.removeItem('role');
    localStorage.removeItem('dmail');
    localStorage.removeItem('docid');
    localStorage.removeItem('name');
    localStorage.removeItem('logged');
    window.location.href='/doctorlogin'

  }

  handleDelete(deletObj:Doctor)
  {
    let deleteid = deletObj.doctorid;
    if(deleteid)
    {
      this.pfservice.deleteDoctorRecord(deleteid).subscribe({
        next : (data)=>{alert(data);
        this.handleLogout();
        },
        error : (err) => {console.log("There is an error in deleting ",err)},
        complete : ()=> {console.log("The delete call is completed");}
      })
    }
  }

}
