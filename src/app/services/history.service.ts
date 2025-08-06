import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { History } from '../models/MedicalHistory';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  constructor(private http:HttpClient) { }
 
  strUrl = "http://localhost:8080/medicalHistory/";

  getAllHistory(): Observable<any>{
    let strGetUrl = this.strUrl+"viewAllHistory";
    console.log(this.http.get(strGetUrl));
    return this.http.get(strGetUrl);
  }
 
  getHistoryByPatient(id: string):Observable<any>{
    let strGetByPatientUrl = this.strUrl+"viewpatienthistory/"+id;
    console.log("The backend call is ",strGetByPatientUrl);
    
    return this.http.get(strGetByPatientUrl);
  }
 
  addHistory(formData : FormData) : Observable<any>{
    let insertUrl = this.strUrl+"createHistory";
    console.log(formData);
  
    return this.http.post(insertUrl,formData,{'responseType':'text'});
  }
 
  deleteHistory(id:number): Observable<any>{
    let strDelUrl = this.strUrl+"deleteHistory/"+id;
    return this.http.delete(strDelUrl,{'responseType':'text'});
  }
 
  editHistory(formData : FormData,id : number):Observable<any>{
    let updateStrURL = this.strUrl+"updateHistory/"+id;

    console.log("In the edit function from the service ...");
    console.log("The form data is ",formData);
 
    return this.http.put(updateStrURL,formData,{ 'responseType':'text'});
  }
 
  getHistoryByPatientId(id:number){
    let strgetUrlById = this.strUrl+"viewAllByPatientId/"+"322";
    console.log(strgetUrlById);
    return this.http.get(strgetUrlById);
  }
}
