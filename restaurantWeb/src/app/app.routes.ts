import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';

import { AboutComponent } from './component/about/about.component';
import { ServiceComponent } from './component/service/service.component';
import { LoginComponent } from './component/login/login.component';

import { SignupComponent } from './component/signup/signup.component';
import { AdminDashboardComponent } from './component/admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './component/user-dashboard/user-dashboard.component';
import { adminGuard } from './guards/admin.guard';
import { MyaccountComponent } from './component/myaccount/myaccount.component';
import { Menu2Component } from './component/menu2/menu2.component';
import { TableBookingComponent } from './component/table-booking/table-booking.component';





export const routes: Routes = [
    {path:"home",component:HomeComponent},
  
    {path:"about",component:AboutComponent},
    {path:"service",component:ServiceComponent},
    {path:"table-booking",component:TableBookingComponent},
    {path:"login",component:LoginComponent},
    { path: "admin-dashboard", component: AdminDashboardComponent ,canActivate: [adminGuard]},
    {path:"signup",component:SignupComponent},
    {path:"myaccount",component:MyaccountComponent},
    {path:"menu2",component:Menu2Component},
    {path:"**",component:HomeComponent},
    { path: 'user-dashboard', component: UserDashboardComponent },
];


