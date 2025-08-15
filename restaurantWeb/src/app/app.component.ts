import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink,RouterLinkActive,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'restaurantWeb';

  constructor(private router:Router){

  }
 

  navigateToCart() {
    this.router.navigate(['/cart']);
  }


  openSocial(platform: string) {
    let url = '';

    switch (platform) {
      case 'facebook':
        url = 'https://www.facebook.com/your-profile'; // Replace with your Facebook profile link
        break;
      case 'instagram':
        url = 'https://www.instagram.com/your-profile'; // Replace with your Instagram profile link
        break;
      case 'twitter':
          url = 'https://www.twitter.com/your-twitter-profile';
          break;  
      case 'whatsapp':
        url = 'https://wa.me/your-phone-number'; // Replace with your WhatsApp link (formatted as https://wa.me/your-phone-number)
        break;
    }

    window.open(url, '_blank'); // Opens the social media link in a new tab
  }
}
