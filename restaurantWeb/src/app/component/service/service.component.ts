import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [NgFor],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css'
})
export class ServiceComponent {

  services = [
    {
      title: 'Dine-In',
      description: 'Enjoy a meal in our cozy restaurant environment.',
      icon: 'fa-solid fa-utensils'
    },
    {
      title: 'Takeaway',
      description: 'Order food to-go and enjoy it wherever you like.',
      icon: 'fa-solid fa-bag-shopping'
    },
    {
      title: 'Delivery',
      description: 'Get your favorite dishes delivered to your doorstep.',
      icon: 'fa-solid fa-truck'
    },
    {
      title: 'Table Services',
      description: 'Reserve a table and get excellent table service.',
      icon: 'fa-solid fa-table'
    },
    {
      title: 'Banquet & Event Services',
      description: 'Host your events and banquets with our exceptional services.',
      icon: 'fa-solid fa-calendar'
    },
    {
      title: 'Online Ordering & Payment',
      description: 'Order and pay online for a hassle-free experience.',
      icon: 'fa-solid fa-credit-card'
    },
    {
      title: 'Wi-Fi Access',
      description: 'Stay connected with free Wi-Fi access in our restaurant.',
      icon: 'fa-solid fa-wifi'
    },
    {
      title: 'Customer Feedback',
      description: 'Share your feedback and help us improve our services.',
      icon: 'fa-solid fa-comments'
    }
  ];

}
