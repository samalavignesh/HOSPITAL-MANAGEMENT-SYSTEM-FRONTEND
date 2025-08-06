import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { User } from '../models/Patient';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  signupForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: PatientService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      role: ['Patient', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      password: [''],

      address: ['', Validators.required],
      age: ['', Validators.required],
      bloodgroup: ['', Validators.required],
      gender: ['', Validators.required],
    });
  }

  addUser() {
    if (this.signupForm.invalid) {
      return;
    }

    const user: User = this.signupForm.value;

    this.service.addUser(user).subscribe({
      next: (data) => {
        console.log('The data is ', data);
        alert(data);
        if (data == 'Registration Unsuccessful') {
          console.log(
            'Email already existed please register with another one '
          );
        } else {
          alert('login succesful');
          this.router.navigate(['/login']);
        }
      },
      error: (err) => {
        console.log('There is an error in the login ', err);
        alert('there is an error');
      },
      complete: () => {
        console.log('The login call is completed');
      },
    });
  }

  goToLogin() {
    this.router.navigate(['login']);
  }
}
