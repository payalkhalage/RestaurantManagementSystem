


import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';  // Assuming AuthService handles user session

@Component({
  selector: 'app-table-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './table-booking.component.html',
  styleUrls: ['./table-booking.component.css']  // Correct spelling: "styleUrls"
})
export class TableBookingComponent implements OnInit {
  availableTables: any[] = [];
  bookedTables: Set<number> = new Set();
  bookingData = {
    userId: '',  // Will be filled with the current logged-in user ID
    tableId: '',
    bookingTime: '',
    duration: ''
  };

  constructor(private bookingService: BookingService, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadAvailableTables();
    this.getUserId();
   console.log('Retrieved User ID:', this.bookingData.userId);  // Get the logged-in user ID when the component is initialized
  }
  checkIfTableIsBooked(tableId: number): boolean {
    return this.bookedTables.has(tableId);
  }

  loadAvailableTables(): void {
    this.bookingService.getAvailableTables().subscribe(
      (tables) => {
        this.availableTables = tables;
        this.availableTables.forEach(table => {
          // Check if the table is booked and mark it as unavailable
          table.isBooked = this.checkIfTableIsBooked(table.id); // Implement this function to check the booked status
        });
      },
      (error) => {
        console.error('Error loading available tables:', error);
      }
    );
  }

  // Fetch the current user's ID
  getUserId(): void {
    // 
    this.bookingData.userId = this.authService.getCurrentUserId() || '';
    console.log('Current User ID:', this.bookingData.userId);
  }

  
bookTable(): void {
  if (!this.bookingData.userId) {
    alert('User ID is missing. Please log in.');
    return;
  }

  if (!this.bookingData.tableId || !this.bookingData.bookingTime || !this.bookingData.duration) {
    alert('Please fill in all booking details.');
    return;
  }

  this.bookingService.bookTable(this.bookingData).subscribe(
    (response) => {
      alert(response.message);
      this.loadAvailableTables();  // Refresh available tables after successful booking
    },
    (error) => {
      console.error('Error booking table:', error);
      alert('Failed to book table. Please try again.');
    }
  );
}
}
