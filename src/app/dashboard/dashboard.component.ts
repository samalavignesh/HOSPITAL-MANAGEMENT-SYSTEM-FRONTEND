import { Component } from '@angular/core';
import { Doctor } from '../models/Doctor';
import { UserData } from '../models/Patient';
import { DoctorService } from '../services/doctor.service';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  curUser=''
  curUserObj!:UserData
  curEmail=''
  bdoctor=false
  curDoctorid=''
  curDoctorObj!:Doctor
  
  ngOnInit()
  {
    let role=localStorage.getItem('role')
    this.curUser=localStorage.getItem('name') || '';
    this.bdoctor=(role==="doctor");
    this.fetchUserData();
    
  }

  constructor(private pservice:PatientService,private dservice: DoctorService) {

  }

  fetchUserData()
  {
    let lrole = localStorage.getItem('role')
    if(lrole && lrole =='patient')
    {

      let email = localStorage.getItem('mailid');
      if(email)
      {
        this.curEmail=email;
      }
      this.pservice.getUserData(this.curEmail).subscribe({
        next : (data)=> {
          this.curUserObj=data;
          let cname = this.curUserObj.name;
          if(cname)
          {
            localStorage.setItem('name',cname);
            this.curUser=cname;
          }
        },
        error:(err) => {
          console.log("there is an error ");
          
        }
      })
    }

    else
    {
      let doctorid = localStorage.getItem('docid');
      console.log("The entered doctor in dashboard withdoctorid ",doctorid);
      
      if(doctorid)
      {
        this.curDoctorid=doctorid;
        console.log("Calling the service from the doctor ...");
        
      }
      this.dservice.getUserData(this.curDoctorid).subscribe({
        next : (data)=> {
          this.curDoctorObj=data;
          console.log("The retrieved object is ",this.curDoctorObj);
          
          let cname = this.curDoctorObj.doctorname;
          if(cname)
          {
            console.log("The doctor name is ",cname);
            
            localStorage.setItem('name',cname);
            this.curUser=cname;
          }
        },
        error:(err) => {
          console.log("there is an error ");
          
        }
      })
    }
    }

}


