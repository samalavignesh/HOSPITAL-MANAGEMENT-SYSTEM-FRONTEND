import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Appointment } from '../models/Appointment';
import { Doctor } from '../models/Doctor';
import { AppointmentService } from '../services/appointment.service';

declare var bootstrap: any;

@Component({
  selector: 'app-appointment',
  standalone: false,
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css'
})
export class AppointmentComponent {

  appointForm!: FormGroup;
  appointmentList: any;
  bshowBookingForm = false;
  bshowAppointmentsForPatient = false;
  bshowUpcomingAppointmentsForDoctors = false;
  bshowUpAllAppointmentsForDoctors = false;
  bshowUpdateForm = false;
  bshowAvailabilityStatus = false;
  returnedTimeSlot = '';
  returnedAvailability: any;
  role = false;
  bPatient = true;
  currPatient = '';
  currDoctor = '';
  selectedAppointment: Appointment | null = null;
  loading = false;
  selectedSlot:string='';
  displaySlotLabels:string[]=[]
  currPatientName=''
  bShowCardDescription=true

  activeAction = ''
  minDate!:string

  labelTimeDict: { [key: string]: string }=
  {
  9: "9AM - 10AM",
  10: "10AM - 11AM",
  11: "11AM - 12PM",
  12: "12PM - 1PM",
  13: "1PM - 2PM",
  14: "2PM - 3PM",
  15: "3PM - 4PM",
  16: "4PM - 5PM",
  17:"5PM - 6PM"

  }  


  constructor(private restObj: AppointmentService, private fb: FormBuilder) {
    this.appointForm = this.fb.group({
      appointmentid: ['', Validators.required],
      patientid: [''],
      patientname:[''],
      doctorid: ['', Validators.required],
      doctorname:['',Validators.required],
      note: ['', Validators.required],
      status: ['scheduled', Validators.required],
      appointmentdate: ['', Validators.required],
      timeslot: ['', Validators.required],
    });
  }

  ngOnInit() {
    const drole = localStorage.getItem('role');
    if (drole === 'patient') {
      this.bPatient = true;
      const curr = localStorage.getItem('usid');
      if (curr) this.currPatient = curr;
      const pname = localStorage.getItem('name');
      if(pname) {
        this.currPatientName=pname
      }
    } else {
      this.bPatient = false;
      const currd = localStorage.getItem('docid');
      if (currd) this.currDoctor = currd;
    }
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  
  }

  bShowDoctorSelection=false

  handleBookingByDoctorSelecting(){
    this.bshowBookingForm = false;
    this.bshowAppointmentsForPatient = false;
    this.bShowDoctorSelection=true
    this.bShowCardDescription=false;
    this.activeAction='selectDoctor'

  }

  selectedDomain=''
  doctorList:any

  handleSearch(){
    
    this.restObj.searchDoctors(this.selectedDomain).subscribe({

      next : (data)=> {this.doctorList=data},
      error : (err) => {console.log("the error is ",err);},
      complete : ()=> {console.log("Completed the search call");}

    })
  }



  handleBooking() {
    this.bshowBookingForm = true;
    this.bshowAppointmentsForPatient = false;
    this.bShowDoctorSelection=false;
    this.bShowCardDescription=false;
    this.activeAction='booking'
  }

  handleBookNowByDoctor(doc : Doctor)
  {
    console.log("The object passed is ",doc);
    
    this.bshowBookingForm=true;
    this.bShowDoctorSelection=false;
    this.bShowCardDescription=false;

    this.appointForm.patchValue({
      doctorid : doc.doctorid,
      doctorname:doc.doctorname
    })
  }


  viewAppointmentsByPatient() {
    this.bshowBookingForm = false;
    this.bshowAppointmentsForPatient = true;
    this.bShowDoctorSelection=false;
    this.bShowCardDescription=false;
    this.activeAction='viewpatient'
    this.restObj.viewAppointByPatient(this.currPatient).subscribe({
      next: (data) => { this.appointmentList = data; },
      error: (err) => console.log(err),
    });
  }

  viewAllDoctorAppointments() {
    this.bshowUpAllAppointmentsForDoctors = true;
    this.bshowBookingForm=false;
    this.bShowCardDescription=false;
    this.activeAction='doctorsview'
    this.restObj.viewAllDoctorAppoint(this.currDoctor).subscribe({
      next: (data) => {this.appointmentList = data;},
      error: (err) => console.log(err),
    });
  }

  viewUpcomingAppointmentsByDoctor() {
    this.bshowUpAllAppointmentsForDoctors = true;
    this.bShowCardDescription=false;
    this.activeAction='doctorsviewup'
    this.restObj.viewUpcomingAppointByDoctor(this.currDoctor).subscribe({
      next: (data) => this.appointmentList = data,
      error: (err) => console.log(err),
    });
  }

  availabilitySlots: string[] = [];
  availabilityStatus: string = '';
  
  handleAvailabilityStatus() {
    const docId = this.appointForm.get('doctorid')?.value;
    const tdate = this.appointForm.get('appointmentdate')?.value;
  
    this.restObj.getAvailability(docId, tdate).subscribe({
      next: (data) => {
        this.returnedAvailability = data;
        this.returnedTimeSlot = data.timeslot;
        this.bshowAvailabilityStatus = true;
  
        this.availabilityStatus = data.timeslot;
  
        this.availabilitySlots = [];
        this.displaySlotLabels = [];
        
        let hour = 9;
        let i = 0;
        
        while (i < this.availabilityStatus.length) {
          if (hour === 13) {
            hour++; 
            continue;
          }
        
          this.availabilitySlots.push(hour.toString());
          this.displaySlotLabels.push(`${this.formatHour(hour)} - ${this.formatHour(hour + 1)}`);
          
          hour++;
          i++;
        }

      },
      error: (err) => console.log(err),
    });
  }
  
  
  formatHour(hour: number): string {
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h = hour % 12 === 0 ? 12 : hour % 12;
    return `${h} ${ampm}`;
  }
  
  
  selectSlot(slot: string) {
    this.selectedSlot = slot;
    this.appointForm.patchValue({ timeslot: parseInt(slot) }); 
  }

  handleAvailabilityStatusByDoctor(){

    console.log("Entered the doctor viewing status ...");
    
    let docid = localStorage.getItem('docid');
    console.log("The docid is ",docid);
    
    if(docid)
    {
        let updatedDate = this.appointForm.get('appointmentdate')?.value;
        console.log("The updated date and time is ",docid,updatedDate);
        
        this.restObj.getAvailability(parseInt(docid), updatedDate).subscribe({
          next: (data) => {
            this.returnedAvailability = data;

            this.returnedTimeSlot = data.timeslot;
            this.bshowAvailabilityStatus = true;
            console.log("The returned data is ",data);
            
            this.availabilityStatus = data.timeslot;
      
            this.availabilitySlots = [];
            this.displaySlotLabels = [];
            
            let hour = 9;
            let i = 0;
            
            while (i < this.availabilityStatus.length) {
              if (hour === 13) {
                hour++;
                continue;
              }
            
              this.availabilitySlots.push(hour.toString());
              this.displaySlotLabels.push(`${this.formatHour(hour)} - ${this.formatHour(hour + 1)}`);
              
              hour++;
              i++;
            }
    
          },
          error: (err) => console.log(err),
        });
    }
  }
  
  
  bookAppointment() {
    const appointmentObj = this.createAppointmentObj();

    console.log("the newly created appointment is ",appointmentObj);
    

    this.restObj.bookAppoint(appointmentObj).subscribe({
      next: (data) => {
        alert(data);
        this.viewAppointmentsByPatient();
        this.appointForm.patchValue({
          appointmentid: '',
          patientid: '',
          doctorid: '',
          note: '',
          status: 'scheduled',
          appointmentdate: '',
          timeslot: '',

        });
        this.bshowAvailabilityStatus=false;
      },
      error: (err) => console.log(err),
    });
  }

  completeAppointment(recordid: number) {
    this.restObj.completeAppoint(recordid).subscribe({
      next: (data) => {
        alert(data);
        this.viewAllDoctorAppointments();
      },
      error: (err) => console.log(err),
    });
  }

  cancelAppointment(recordid: number) {
    this.restObj.cancelAppoint(recordid).subscribe({
      next: (data) => {
        alert(data);
        this.viewAllDoctorAppointments();
      },
      error: (err) => console.log(err),
    });
  }

  handleReschedule(appObj: Appointment) {
    this.selectedAppointment = appObj;
    this.bshowUpdateForm = true;
    console.log("The patched object is ",appObj);
    
    this.appointForm.patchValue(appObj);

    const modal = new bootstrap.Modal(document.getElementById('staticBackdrop'));
    modal.show();

  }

  resheduleAppointment() {
    this.loading = true;

    let id = this.appointForm.get(['appointmentid'])?.value;
    const appointmentObj = this.updateAppointment();
    console.log("The required appointment obj is ",appointmentObj);
    
    this.restObj.rescheduleAppoint(appointmentObj,id).subscribe({
      next: (data) => {
        alert(data);
        this.bshowUpdateForm = false;
        this.viewAllDoctorAppointments();
        const modal = bootstrap.Modal.getInstance(document.getElementById('staticBackdrop'));
        modal?.hide();

      },
      error: (err) => console.log(err),
      complete: () => this.loading = false,
    });
  }

  private createAppointmentObj(): Appointment {
    return new Appointment(
      parseInt(this.currPatient),
      this.currPatientName,
      this.appointForm.get('doctorid')?.value,
      this.appointForm.get('doctorname')?.value,
      this.appointForm.get('note')?.value,
      this.appointForm.get('status')?.value,
      this.appointForm.get('appointmentdate')?.value,
      this.appointForm.get('timeslot')?.value
    );
  }

  private updateAppointment(): Appointment {
    
    return new Appointment(
      this.appointForm.get('patientid')?.value,
      this.appointForm.get('patientname')?.value,
      parseInt(this.currDoctor),
      this.appointForm.get('doctorname')?.value,
      this.appointForm.get('note')?.value,
      this.appointForm.get('status')?.value,
      this.appointForm.get('appointmentdate')?.value,
      this.appointForm.get('timeslot')?.value
    );
  }
}
