import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgFor, NgIf,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  password: string = '';
  email: string = '';
  errorMessage: string = ''; 

  constructor(private router: Router, private authService: AuthService,private http:HttpClient) {}

 
 

onLogin() {
  const loginData = {
    email: this.email,
    password: this.password
  };

  // Post login credentials to the backend API
  this.http.post<{ success: boolean, role: string, userId: string, token: string }>('http://localhost:3000/api/login', loginData)
    .subscribe(response => {
      if (response.success) {
        // Store the userId, token, and email in localStorage
        localStorage.setItem('userId', response.userId);
        console.log('Stored User ID:', localStorage.getItem('userId'));
        localStorage.setItem('token', response.token);
        localStorage.setItem('userEmail', loginData.email);

        // Set user role using AuthService
        this.authService.setUser({ role: response.role,userId:response.userId });

        // Check the role and navigate to the correct page
        console.log(response.role);
        if (response.role === 'admin') {
          console.log('Admin logged in, navigating to admin dashboard');
          this.router.navigate(['/admin-dashboard']); // Navigate to admin dashboard
        } else {
          console.log('Customer logged in, navigating to home page');
          this.router.navigate(['/home']); // Navigate to home page for customers
        }
      }
    }, (error: HttpErrorResponse) => {
      // Handle login errors
      if (error.status === 401) {
        this.errorMessage = 'Invalid credentials. Please try again.';
      } else {
        this.errorMessage = 'Login failed. Please try again later.';
      }
    });
}

  




  navigateToSignup() {
    this.router.navigate(['/signup']);
  }

}

