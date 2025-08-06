import { Component } from '@angular/core';
import { PatientService } from '../services/patient.service';
import { OnInit } from '../../../node_modules/@angular/core/index';
import { FormGroup,FormBuilder } from '@angular/forms';
import { User, UserData } from '../models/Patient';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patientprofile',
  standalone: false,
  templateUrl: './patientprofile.component.html',
  styleUrl: './patientprofile.component.css'
})
export class PatientprofileComponent {

  constructor(private pfservice :PatientService,private fb : FormBuilder,private router : Router){
    this.updateForm = this.fb.group({
        id:[''],
        name:[''],
        email:[''],
        role:[''],
        phone:[''],
        password:[''],
        address:[''],
        age:[''],
        bloodgroup:[''],
        gender:['']
 
    })
  }
 
  ngOnInit(){
    console.log("rendering the profile page ...");
          this.fetchUserDetails();
 
  }
 
  updateForm!:FormGroup
  bshowProfile=true
 
  email:any
 
  userObj !: UserData
 
 
 
  fetchUserDetails(){
 
   let localmail = localStorage.getItem('mailid')
   console.log("the local mail is ",localmail);
   
    this.email=localmail
    return this.pfservice.getUserData(this.email).subscribe({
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
 
  handleUpdate(obj : UserData){
 
    this.bshowProfile=false
 
    console.log("ENtered the whole update");
   
      this.updateForm.patchValue({
 
      id:obj.userID,
      name:obj.name,
      email:obj.email,
      role:obj.role,
      phone:obj.phone,
      password:obj.password,
      address:obj.address,
      age:obj.age,
      bloodgroup:obj.bloodgroup,
      gender:obj.gender
 
    })
    let bg = this.updateForm.get(['bloodgroup'])?.value;
    let gen = this.updateForm.get(['gender'])?.value;
 
 
    console.log("The data in the bloodgroup is ",bg , gen );
   
 
    console.log("The form before updating  is ",this.updateForm);
   
  }
 
  handleUpdateSubmit(){
 
    console.log("ENtered to update the details ...");
   
    let id = this.updateForm.get(['id'])?.value;
    let name = this.updateForm.get(['name'])?.value;
    let email = this.updateForm.get(['email'])?.value;
    let role = this.updateForm.get(['role'])?.value;
    let phone = this.updateForm.get(['phone'])?.value;
    let address = this.updateForm.get(['address'])?.value;
    let password = this.updateForm.get(['password'])?.value;
    let age=this.updateForm.get(['age'])?.value;
   
    let gender=this.updateForm.get(['gender'])?.value;
    let bloodgroup=this.updateForm.get(['bloodgroup'])?.value;
    let userObj2 = new UserData(id, name, email, role, phone, password, address,age,gender,bloodgroup);
 
    console.log("the sending data is ",userObj2);
 
    console.log("Before going to backend ...");
   
   
    this.pfservice.updateUser(userObj2).subscribe({
      next : ()=> {alert('data updated succesfully..');
                  window.location.reload();
                  console.log("The updated data is ",userObj2);
                 
                  this.bshowProfile=true;
    },
      error:(err) => {console.log(err);},
      complete : ()=> {console.log("Update call is completed...");
      }
    })
  }
 
 
  handleLogout()
  {
    localStorage.removeItem('role');
    localStorage.removeItem('mailid');
    localStorage.removeItem('usid');
    window.location.href='/login'
 
  }
 
  handleDelete(deletObj:UserData)
  {
    let deleteid = deletObj.userID;
    this.pfservice.deleteUser(deletObj).subscribe({
      next : (data)=>{alert(data);
      this.handleLogout();
      },
      error : (err) => {console.log("There is an erro in deleting ",err)},
      complete : ()=> {console.log("The delete call is completed");}
    })
  }
 

}
