import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { AvailabilityComponent } from './availability/availability.component';
import { HistoryComponent } from './history/history.component';
import { DoctorloginComponent } from './doctorlogin/doctorlogin.component';
import { DoctorregisterComponent } from './doctorregister/doctorregister.component';
import { PatientprofileComponent } from './patientprofile/patientprofile.component';
import { DoctorprofileComponent } from './doctorprofile/doctorprofile.component';
import { CapitalizePipe } from './capitalize.pipe';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    AppointmentComponent,
    AvailabilityComponent,
    HistoryComponent,
    DoctorloginComponent,
    DoctorregisterComponent,
    PatientprofileComponent,
    DoctorprofileComponent,
    CapitalizePipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
