import { Injectable } from '@angular/core';

import {HttpClient  }  from '@angular/common/http';
 
import { Doctor, DoctorLogin } from '../models/Doctor';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  constructor(private http:HttpClient) { }
 
  strURL = "http://localhost:8080/doctor/"
 
  getAllDoctors():Observable<any>{
    let strgetURL = this.strURL + "Getalldoctors"
    return this.http.get(strgetURL);
  }


  getUserData(docid:string)
  {
    let fetchUrl = this.strURL+'getDoctorById?id='+docid;
    return this.http.get<Doctor>(fetchUrl);
  }
 
  addDoctorRecord(docObj:Doctor) : Observable<any>{
    let insertURL = this.strURL + "register";
    let docObjJSON = JSON.stringify(docObj);
    console.log("The stringify data is ",docObjJSON);
   
    console.log("The target url is ",insertURL);
   
    let headers = {'content-type':'application/json'}
    return this.http.post(insertURL,docObjJSON,{'headers':headers,'responseType':'text'});
  }
 
  editDoctorRecord(docObj:Doctor,id : number) : Observable<any>{

    let doctorid = docObj.doctorid;
  
      let updateURL = this.strURL + "updateprofile/"+id;
      let docObjJSON = JSON.stringify(docObj);
     
      let headers = {'content-type':'application/json'} //responseType:Text
    return this.http.put(updateURL,docObjJSON,{'headers':headers,'responseType':'text'});
  }
 
  deleteDoctorRecord (doctorId : number):Observable<any>{
    let strDeleteURL = this.strURL + "deletedoctor/"+doctorId;
    return this.http.delete(strDeleteURL,{'responseType':'text'});
  }

  doctorLogin(loginObj : DoctorLogin) : Observable<number>{

    let targetUrl = this.strURL+"login";
    let loginObjJson = JSON.stringify(loginObj);
    console.log("The stringify data is ",loginObjJson);
   
    console.log("The target url is ",targetUrl);
   
    let headers = {'content-type':'application/json'} 
    
    return this.http.post<number>(targetUrl,loginObjJson,{'headers':headers})
  }


}
