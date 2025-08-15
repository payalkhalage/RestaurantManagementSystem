// // import { CanActivateFn } from '@angular/router';

// // export const adminGuard: CanActivateFn = (route, state) => {
// //   return true;
// // };


// import { CanActivateFn, Router } from '@angular/router';
// import { inject } from '@angular/core';
// import { AuthService } from '../services/auth.service';

// export const adminGuard: CanActivateFn = (route, state) => {
//   const authService = inject(AuthService); // Inject AuthService to get user role
//   const router = inject(Router); // Inject Router to navigate if not admin

//   const userRole = authService.getUserRole();

//   if (userRole === 'admin') {
//     return true; // Allow access if user is admin
//   } else {
//     // Redirect to the home page if the user is not an admin
//     router.navigate(['/home']);
//     return false; // Prevent access to the route
//   }
// };
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class adminGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    const user = this.authService.getCurrentUser();
    
    if (user && user.role === 'admin') {
      return true; // Allow navigation if the user is an admin
    } else {
      this.router.navigate(['/home']); // Redirect to home if not admin
      return false; // Block navigation
    }
  }
}
