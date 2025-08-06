import { Component } from '@angular/core';
import { FormBuilder,FormGroup } from '@angular/forms';
import { Availability } from '../models/Availability';
import { AvailabilityService } from '../services/availability.service';

@Component({
  selector: 'app-availability',
  standalone: false,
  templateUrl: './availability.component.html',
  styleUrl: './availability.component.css'
})
export class AvailabilityComponent {

  bset=false;
  bview=false;
  bweek=false;
  returnedTimeSlot=''
  bhsowDescCards=true;

  curDoctor=''
  minDate!:string
  avList:any


  ngOnInit(){

    let docid = localStorage.getItem('docid');
    if(docid)
    {
      this.curDoctor=docid;
    }
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }
 
  setAv!: FormGroup
  viewForm! : FormGroup
 
  constructor(private fb:FormBuilder,private rest:AvailabilityService){
    this.setAv=this.fb.group({
      id:[''],
      doctorid:this.curDoctor,
      date:[''],
      timeslot:['FFFFFFFF']
    });
    this.viewForm=this.fb.group({
      ndoctor:[''],
      tdate:['']
    });
 
  }
 
  setAvailability(){
    this.bset=true;
    this.bview=false;
    this.bweek=false;
    this.btime=false;
    this.bhsowDescCards=false;
 
    this.bs1=false;
    this.bs2=false;
    this.bs3=false;
    this.bs4=false;
    this.bs5=false;
    this.bs6=false;
    this.bs7=false;
    this.bs8=false;
    this.setAv.patchValue({
      id:'',
      doctorid:'',
      date:'',
      timeslot:'FFFFFFFF'
    })
  }
 
  viewAvailability(){
    this.bset=false;
    this.bview=true;
    this.btime=false;
    this.bweek=false;
    this.bhsowDescCards=false;
  }
 
 
  set(){

 
    let nId=this.setAv.get(['id'])?.value;
    let ndoctorId = parseInt(this.curDoctor);

    let tdate=this.setAv.get(['date'])?.value;
 
    let strAvail='';
    for(let i=1;i<=8;i++)
    {
     
        let val=(this as any )[`bs${i}`];
        console.log(val);
       
        if(val)
        {
          strAvail=strAvail+'T';
        }
        else{
          strAvail=strAvail+'F';
        }
    }
 
    console.log("The sending string is ",strAvail);
   
 
    let avObj=new Availability(ndoctorId,tdate,strAvail)
    console.log("The object sending is ",avObj);
    
 
    if(this.bup){
      this.rest.updateAv(avObj,nId).subscribe({
        next:(data:any)=>{alert(data);},
        error:(err:any)=>console.log("Error is : "+JSON.stringify(err)),
        complete:()=>console.log("Updated successfully....")
       })
    }else{
      this.rest.addAv(avObj).subscribe({
        next:(data:any)=>{alert(data)},
        error:(err:any)=>console.log("Error is : "+JSON.stringify(err)),
        complete:()=>console.log("Added successfully....")
      })
    }
   
  }
 
  strtime=''
 
  bup=false;
 
  updateAvv(avObj:Availability){

    this.bset=true;
    this.bview=false;
    this.bweek=false;
    this.bup=true;

    this.setAv.patchValue({
      id:avObj.id,
      doctorid:this.curDoctor,
      date:avObj.date,
      timeslot:avObj.timeslot
    })
   
  }
 

 
  weekSchedules(ndoctorId:string){
    // this.blogin=false;
    this.bset=false;
    this.bview=false;
    this.bweek=true;
    this.bhsowDescCards=false;
    console.log("The call is ",ndoctorId);
    
    this.rest.weekSch(ndoctorId).subscribe({

      next:(data:any)=>{this.avList=data;},
      error:(err:any)=>console.log('Employee error: '+err),
      complete:()=>console.log('Get is Completed')
    });
  }
 
 
 
  btime=false;
 

 
  av!:Availability;
 
  view(){
    this.btime=true;
      // let ndoctor=this.viewForm.get(['ndoctor'])?.value;
      let tdate=this.viewForm.get(['tdate'])?.value;
   
      this.rest.viewByDoctor(this.curDoctor,tdate).subscribe({
      next:(data:any)=>{this.av=data;
        console.log("the data is ",data);
        this.returnedTimeSlot=this.av.timeslot;
        for(let i=1;i<=8;i++)
        {
         
            let val=(this as any )[`bs${i}`];
            console.log(val);
           
            if(this.returnedTimeSlot[i-1]=='T')
            {
              // strAvail=strAvail+'T';
              (this as any)[`bs${i}`]=true;
              console.log(this.bs1);
             
            }
            else{
              (this as any)[`bs${i}`]=false;
            }
        }
      },
      error:(err:any)=>console.log("Error is : "+JSON.stringify(err)),
      complete:()=>console.log("View Successful....")
    })

 
  }
 
  bs1=false;
  bs2=false;
  bs3=false;
  bs4=false;
  bs5=false;
  bs6=false;
  bs7=false;
  bs8=false;
 
  slot1(){
    this.bs1=!this.bs1;
    console.log("the slot status ",this.bs1);
  }
  slot2(){
    this.bs2=!this.bs2;
    console.log("the slot status ",this.bs2);
  }
  slot3(){
    this.bs3=!this.bs3;
    console.log("the slot status ",this.bs3);
  }
  slot4(){
    this.bs4=!this.bs4;
    console.log("the slot status ",this.bs4);
  }
  slot5(){
    this.bs5=!this.bs5;
    console.log("the slot status ",this.bs5);
  }
  slot6(){
    this.bs6=!this.bs6;
    console.log("the slot status ",this.bs6);
  }
  slot7(){
    this.bs7=!this.bs7;
    console.log("the slot status ",this.bs7);
  }
  slot8(){
    this.bs8=!this.bs8;
    console.log("the slot status ",this.bs8);
  }
}
