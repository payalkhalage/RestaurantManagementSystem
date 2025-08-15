import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
private apiUrl="http://localhost:3000/api";
  constructor(private http:HttpClient) { }


  getUserDetails(email:string):Observable<any>{
    return this.http.get(`${this.apiUrl}/myaccount`,{params:{email}});
  }

  updateUserDetails(user: any):Observable<any>{
    return this.http.put<any>('http://localhost:3000/api/updateUser', user);
  }

}
