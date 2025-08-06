import { Component, OnInit, HostListener } from '@angular/core'; 
import { Router } from '../../node_modules/@angular/router/router_module.d-Bx9ArA6K';
 
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit { 
 
  title = 'HospitalManagement';
 
  bpatient: boolean = true; 
  bLogged: boolean = false; 
 
  isDropdownOpen: boolean = false; 
  userstringname=''
  firstLetter=''
  email=''
  isLogged=false

  patientname=''
  bName=false
  
  ngOnInit() {
   this.fetchGreetings();
   let loggedstatus= localStorage.getItem('logged');
   if(loggedstatus)
   {
    this.isLogged=true;
   }
   let pname = localStorage.getItem('name');
   if(pname)
   {
      this.bName=true;
      this.patientname=pname;
   }

  }

  fetchGreetings()
  {
    let lrole = localStorage.getItem('role');
    console.log("The role is ", lrole);

    
    let uname = localStorage.getItem('name')
    if(uname)
    {
      this.userstringname = uname;
      this.firstLetter=uname.charAt(0).toLocaleUpperCase()
    }
 
    if (lrole) {
      this.bLogged = true;
    }
 
    if (lrole === "patient") { 
      this.bpatient = true;
      let mailid = localStorage.getItem('mailid')
      if(mailid)
      {
        this.email=mailid
      }

    } else {
      this.bpatient = false;
      let mailid = localStorage.getItem('dmail')
      if(mailid)
      {
        this.email=mailid
      }
    }

  }
 
  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout() {
    console.log('Logging out...');

    if (localStorage.getItem('role') == 'patient') {
      localStorage.removeItem('role');
      localStorage.removeItem('usid');
      localStorage.removeItem('name')
      localStorage.removeItem('mailid');
      localStorage.removeItem('logged');
      window.location.href = '/login';
    } else {
      localStorage.removeItem('role');
      localStorage.removeItem('dmail');
      localStorage.removeItem('docid');
      localStorage.removeItem('name')
      localStorage.removeItem('logged');
      window.location.href = '/doctorlogin';
    }
 
 
    this.bLogged = false; 
    this.isDropdownOpen = false; 
 
  }
 
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    const target = event.target as HTMLElement;
    const profileDropdownContainer = document.querySelector('.profile-dropdown-container');
 
    if (profileDropdownContainer && !profileDropdownContainer.contains(target)) {
      this.isDropdownOpen = false;
    }
  }
}
 
 