import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-myaccount',
  standalone: true,
  imports: [NgIf,FormsModule,CommonModule],
  templateUrl: './myaccount.component.html',
  styleUrl: './myaccount.component.css'
})
export class MyaccountComponent implements OnInit{
  user:any;
  isEditing: boolean = false; // Toggle for edit mode
  editedUser: any = {};
  userOrders: any[] = [];

  constructor(private userService:UserService,private router:Router,private authService:AuthService){}
  ngOnInit(): void {
      const email = localStorage.getItem('userEmail');
      if(email){
        this.userService.getUserDetails(email).subscribe(
          (data)=>{
            if(data.success){
              this.user=data.user;
            }
          },
          (error)=>{
            console.error('Error fetching user deatils',error);
          }
        );
      }
  }
  toggleEdit() {
    this.isEditing = !this.isEditing;
    this.editedUser={...this.user};
  }

  saveChanges() {
    this.userService.updateUserDetails(this.editedUser).subscribe(
      (response) => {
        if (response.success) {
          this.user = { ...this.editedUser }; // Update local user data on success
          this.isEditing = false; // Exit edit mode
          console.log('Profile updated successfully');
        } else {
          console.error('Error:', response.message);
        }
      },
      (error) => {
        console.error('Error updating user details', error);
      }
    );
  }

  logout(): void {
    localStorage.removeItem('userEmail'); // Clear user data
    localStorage.removeItem('authToken'); // Clear auth token if used
    localStorage.removeItem('userId');
    this.router.navigate(['/login']); // Navigate to login page
  }

 
}
