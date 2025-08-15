import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  fullName: string = '';
  email: string = '';
  password: string = '';
  address: string = '';
  phone: string = '';

  constructor(private router: Router, private authService: AuthService,private http:HttpClient) {}

  onSignup() {

    const signupData = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      address: this.address,
      phone: this.phone
    };



    this.http.post('http://localhost:3000/api/signup', signupData).subscribe(
      (response: any) => {
        if (response.success) {
          // Successfully registered, navigate to another page or show success message
          console.log('Signup successful:', response.message);
          this.router.navigate(['/login']); // Navigate to the login page or any other page
        }
      },
    //   (error) => {
    //     // Handle error responses
    //     console.error('Signup error:', error);
    //     if (error.status === 409) {
    //       alert('Email already in use. Please try another one.');
    //     } else {
    //       alert('An error occurred during signup. Please try again later.');
    //     }
    //   }
    // );
    (error: HttpErrorResponse) => {
      console.error('Signup error:', error);
      if (error.error instanceof ErrorEvent) {
        alert('An error occurred: ' + error.error.message);
      } else {
        if (error.status === 409) {
          alert('Email already in use. Please try another one.');
        } else {
          alert('An error occurred during signup. Please try again later.');
        }
      }
    }
  );
  }



  //   const user = { fullName: this.fullName, email: this.email, password: this.password, address: this.address, phone: this.phone };
  //   this.authService.signup(user).subscribe(response => {
  //     if (response.success) {
  //       this.router.navigate(['/login']);
  //     } else {
  //       alert(response.message ||'Sign up failed. Try again.');
  //     }
  //   }, error => {
  //     console.error('Signup error', error);
  //     alert('Signup failed. Please try again.');
  //   });
  // }
}
