import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { AvailabilityComponent } from './availability/availability.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DoctorloginComponent } from './doctorlogin/doctorlogin.component';
import { DoctorprofileComponent } from './doctorprofile/doctorprofile.component';
import { DoctorregisterComponent } from './doctorregister/doctorregister.component';
import { HistoryComponent } from './history/history.component';
import { LoginComponent } from './login/login.component';
import { PatientprofileComponent } from './patientprofile/patientprofile.component';
import { RegisterComponent } from './register/register.component';

const routes: Routes = [
  {path:'',component:DashboardComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},
  {path:'dashboard',component:DashboardComponent},
  {path:'history',component:HistoryComponent},
  {path:'availability',component:AvailabilityComponent},
  {path:'appointment',component:AppointmentComponent},
  {path:'doctorlogin',component:DoctorloginComponent},
  {path:'doctorregister',component:DoctorregisterComponent},
  {path:'patientprofile',component:PatientprofileComponent},
  {path:'doctorprofile',component:DoctorprofileComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
