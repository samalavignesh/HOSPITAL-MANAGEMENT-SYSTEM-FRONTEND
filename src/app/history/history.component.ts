import { Component } from '@angular/core';
import { History } from '../models/MedicalHistory';
import { HistoryService } from '../services/history.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-history',
  standalone: false,
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})


export class HistoryComponent {
  selectedImage: File | null = null;
 
  ngOnInit(){
    let drole = localStorage.getItem('role')
    if(drole=='patient')
    {
      this.bPatient=true;
      let curr =localStorage.getItem('usid');
      if(curr)
      {

        this.curPatient=curr;
      }


    }
    else{
      this.bPatient=false;
    }
    this.getHistoryByPatient()
  }

  onImageSelected(event: any): void {
    this.selectedImage = event.target.files[0];
  }

  curPatient=''
 
 
  historyForm!: FormGroup
  constructor(private restService: HistoryService, private fb: FormBuilder, private route: Router) {
    this.historyForm = this.fb.group({
      historyid: ['', Validators.required],
      appointmentid: ['', Validators.required],
      docassigned: ['', Validators.required],
      notes: ['', Validators.required],
      patientid: ['', Validators.required],
      prescription: ['', Validators.required],
      treateddate: ['', Validators.required]
    })
  }
 
  bDisplayAll = false;
  bpatientScreen=false;
  bDisplayAdd = false;
  strDisplayHeader = "";
  bToggle = false;
  bPatient=true;
  bDetailed = false;
  nPatientIdForDisplay!:string;
  bPatientSpecific = false;
 
 
  returnData!:any
 
 
 
  displayPatientSpecific() {
    this.bPatientSpecific = true;
    this.bDisplayAdd = false;
    console.log(this.nPatientIdForDisplay)
    this.restService.getHistoryByPatient(this.nPatientIdForDisplay).subscribe({
      next: (data: any) => { console.log(data); this.historyLst = data; },
      error: (err: any) => console.log(JSON.stringify(err)),
      complete: () => console.log("Get by patient Id")
    });
  }
 
  historyLst: any;
  getAllHistory() {
    this.bDisplayAll = true;
    this.bDisplayAdd = false;
    this.restService.getAllHistory().subscribe({
      next: (data) => { this.historyLst = data; },
      error: (err) => console.log(JSON.stringify(err)),
      complete: () => console.log("Get All history Completed")
    });
  }
 
  deleteHistory(id: number) {
    this.restService.deleteHistory(id).subscribe({
      next: (data) => { alert(data); this.getAllHistory(); },
      error: (err) => console.log(JSON.stringify(err)),
      complete: () => console.log("Delete Operation Completed")
    });
  }
  getHistoryByPatient() {
    this.bDisplayAll = false;
    this.bDisplayAdd = false;
    this.bpatientScreen=true;
    this.restService.getHistoryByPatient(this.curPatient).subscribe({
      next: (data) => { this.historyLst = data; },
      error: (err) => console.log(JSON.stringify(err)),
      complete: () => console.log("Get History by patient id Completed")
    });
  }
 
  editHistory(historyObj: History) {
    this.strDisplayHeader = "Edit  History";
    console.log("Entered the edit histriy function");
    
    this.bDisplayAdd = true;
    this.bDisplayAll = false;
    this.bPatientSpecific=false;
 
    this.historyForm.patchValue({
      historyid: historyObj.historyid,
      appointmentid: historyObj.appointmentid,
      docassigned: historyObj.docassigned,
      notes: historyObj.notes,
      patientid: historyObj.patientid,
      prescription: historyObj.prescription,
      treateddate: historyObj.treateddate
    })

    console.log("The edited details are ",this.historyForm);
    
  }
 
  ToggleUser() {
    this.bToggle = !this.bToggle;
    this.bDisplayAll = false;
  }
 
  addRecordDisplay() {
    this.bDisplayAdd = true;
    this.bDisplayAll = false;
    this.bPatientSpecific = false;
    this.bpatientScreen=false;
    this.strDisplayHeader = "Add History";
 
    this.historyForm.patchValue({
      historyid: '',
      appointmentid: '',
      docassigned: '',
      notes: '',
      patientid: '',
      prescription: '',
      treateddate: ''
    })
 
  }
 
  addorEditRecord() {
    this.bDisplayAdd = true;
    this.bDisplayAll = false;
    this.bPatientSpecific = false;
   
    
    let nAppointmentid = this.historyForm.get(['appointmentid'])?.value;
    let strDocassigned = this.historyForm.get(['docassigned'])?.value;
    let strNotes = this.historyForm.get(['notes'])?.value;
    let nPatientid = this.historyForm.get(['patientid'])?.value;
    let strPrescription = this.historyForm.get(['prescription'])?.value;
    let dateTreateddate = this.historyForm.get(['treateddate'])?.value;
 
    let histObj = new History( nAppointmentid, strDocassigned, strNotes, nPatientid, strPrescription, dateTreateddate);
    console.log("The sending edit  object is ", histObj);
 
   
  const formData = new FormData();
  const jsonBlob = new Blob([JSON.stringify(histObj)], { type: 'application/json' });
  formData.append('historyObj', jsonBlob);
  if (this.selectedImage) {
    formData.append('image', this.selectedImage);
  }
 
 
    if (this.strDisplayHeader == "Add History") {
      console.log("The add function form data is ",formData);
      
      this.restService.addHistory(formData).subscribe({
        next: (data) => { alert(data); this.getAllHistory(); },
        error: (err) => console.log(JSON.stringify(err)),
        complete: () => console.log("Adding a History record to the DB is successfull")
      });
    } else {
      console.log("The form Data in componenent is ",formData);
      let histid = this.historyForm.get(['historyid'])?.value;
      this.restService.editHistory(formData,histid).subscribe({
        next: (data) => { alert(data); this.getAllHistory(); },
        error: (err) => console.log(JSON.stringify(err)),
        complete: () => console.log("Editing a History record to the DB is successfull")
      });
    }
  }
 
  ShowDetailed(item: any) {
    this.bDetailed = !this.bDetailed;
 
  }
 
}
