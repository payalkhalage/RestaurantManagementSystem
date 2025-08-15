import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
    private apiUrl = 'http://localhost:3000/api';
    private currentUserId: number = 0; 
  
    constructor(private http: HttpClient) {}
  
    login(username: string, password: string): Observable<any> {
      return this.http.post(`${this.apiUrl}/login`, { username, password });
    }

    signup(user: any): Observable<any> {
      return this.http.post('/api/signup', user); // Use the correct endpoint
  }
  






  private role: string = '';
  private user: any
  setUserRole(role: string) {
    this.role = role;
  }

  getUserRole(): string {
    return this.role;
  }
  setUser(userData: any) {
    this.user = userData;
    localStorage.setItem('user', JSON.stringify(userData)); // Or sessionStorage
  }

  getCurrentUser() {
    return this.user ? this.user : JSON.parse(localStorage.getItem('user') || '{}');
  }

  getUserId(): number {
    return this.currentUserId; // Replace with actual logic to retrieve user ID
  }

  getCurrentUserId(): string | null {
    const token = localStorage.getItem('authToken');  // Assuming the token is stored in localStorage
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));  // Decode the JWT token
      return payload.userId;  // Assuming the token contains a userId field
    }
    return localStorage.getItem('userId');
  }

}
