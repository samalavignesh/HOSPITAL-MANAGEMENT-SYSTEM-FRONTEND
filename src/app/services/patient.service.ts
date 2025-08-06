import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User, UserData, userLogin } from '../models/Patient';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private baseUrl = "http://localhost:8080/users"
 
  constructor(private http:HttpClient) { }
 
  addUser(userObj:User):Observable<any>{
 
    let insertURL=this.baseUrl+"/register";
    let empObjJSON=JSON.stringify(userObj);
    let headers={'content-type':'application/json'}
    return this.http.post(insertURL,empObjJSON,{'headers':headers,'responseType':'text'});
 
  }
 
  loginUser(u: userLogin): Observable<number> {
 
    console.log("Entered the service function");
   
    let LoginURL=this.baseUrl+"/login";
    let headers={'content-type':'application/json'}
    return this.http.post<number>(LoginURL,u,{'headers':headers});
 
  }

  getUserData(email : string ):Observable<any>{
    console.log("Entered the service function");

    let fetchUrl = this.baseUrl+"/dataByEmail/"+email;

    return this.http.get(fetchUrl);
    
  }

  updateUser(userObj : UserData)
  {
    let updateUrl = this.baseUrl+"/updateByEmail/"+userObj.email;
    return this.http.put(updateUrl,userObj,{'responseType':'text'});
  }

  deleteUser(deleteid : UserData)
  {
    let patid = deleteid.userID;
    let deleteUrl = this.baseUrl+"/delete/"+patid;
    return this.http.delete(deleteUrl,{'responseType':'text'});
  }
}
