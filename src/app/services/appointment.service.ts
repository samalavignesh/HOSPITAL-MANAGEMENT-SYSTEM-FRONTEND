import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Appointment } from '../models/Appointment';


@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  constructor(private http : HttpClient) { }

  strUrl = 'http://localhost:8080/appointment/';
  
  viewAllDoctorAppoint(docid:string) : Observable<any>{

    let targetUrl=this.strUrl+'viewAppointmentbyDoctor/'+docid;
    return this.http.get(targetUrl);
    
  }

  viewUpcomingAppointByDoctor(docid:string) : Observable<any>{

    let targetUrl=this.strUrl+'viewUpcomingAppointmentbyDoctor/'+docid;
    return this.http.get(targetUrl);
    
  }

  viewAppointByPatient(patid : string) : Observable<any>{
    let targetURL = this.strUrl+'viewAppointmentsByPatient/'+patid;
    return this.http.get(targetURL);
  }


  bookAppoint(appObj: Appointment): Observable<any> {
    let targetURL = this.strUrl + 'addappointment';
    let headers = { 'content-type': 'application/json' };
    console.log('The url to be send is ', targetURL);
    console.log('The object before is ', appObj);

    return this.http.post(targetURL, appObj, {
      headers: headers,
      responseType: 'text',
    });
  }

  getAvailability(docId:number,tdate:Date):Observable<any> {
    let targetURL = this.strUrl+'viewDoctorsAvailability/'+docId+'?tdate='+tdate;
    console.log("The url to be send is ",targetURL);
    return this.http.get(targetURL);
    
  }

  completeAppoint(recordId: number): Observable<any> {
    let targetURL = this.strUrl + 'completeAppointment/' + recordId;
    console.log('The url to be send is ', targetURL);
    return this.http.put(targetURL, null, { responseType: 'text' });
  }

  cancelAppoint(recordId: number): Observable<any> {
    let targetURL = this.strUrl + 'cancelAppointment/' + recordId;
    console.log('The url to be send is ', targetURL);
    return this.http.put(targetURL, null, { responseType: 'text' });
  }

  rescheduleAppoint(obj : Appointment,id : number) : Observable<any> {
    let targetURL = this.strUrl + 'updateAppointmentByObj/'+id;
    console.log('The url to be send is ', targetURL);
    return this.http.put(targetURL, obj, { responseType: 'text' });
  }

  searchDoctors(domain:string) : Observable<any>{

    let fetchUrl = this.strUrl+'getdoctorsbydomain/'+domain;
    console.log("The url to be sent is ",fetchUrl);
    return this.http.get(fetchUrl)    
  }
}
