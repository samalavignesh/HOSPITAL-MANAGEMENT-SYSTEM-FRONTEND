import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Availability } from '../models/Availability';

@Injectable({
  providedIn: 'root'
})
export class AvailabilityService {

  constructor(private http:HttpClient) { }
  strURL="http://localhost:8080/availability/"
 
  addAv(avObj:Availability):Observable<any>{
    let insertStrURL=this.strURL+"addAvailability";
    let avObjJSON=JSON.stringify(avObj);
    console.log("The data to be send is ",avObjJSON);
    
    let headers={'content-type':'application/json'}
    return this.http.post(insertStrURL,avObjJSON,{'headers':headers,'responseType':'text'});
  }
 
  updateAv(avObj:Availability,id :number):Observable<any>{
    let updateStrURL=this.strURL+"updateAvailability/"+id;
    let avObjJSON=JSON.stringify(avObj);
    let headers={'content-type':'application/json'}
    return this.http.put(updateStrURL,avObjJSON,{'headers':headers, 'responseType':'text'});
  }
 
  viewByDoctor(ndoctorId:string,tdate:Date):Observable<any>{
    let strgetURL=this.strURL+"viewAvailability?doctorId="+ndoctorId+"&tdate="+tdate;
    return this.http.get(strgetURL);
  }
 
  weekSch(ndoctorId:string):Observable<any>{
    let strgetURL=this.strURL+"viewnext7days/"+ndoctorId;
    console.log("The url is ",strgetURL);
    
    return this.http.get(strgetURL);
  }
}
