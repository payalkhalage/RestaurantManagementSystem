import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getAvailableTables(): Observable<any> {
    return this.http.get(`${this.baseUrl}/availableTables`);
  }

  bookTable(bookingData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/bookTable`, bookingData);
  }
}
