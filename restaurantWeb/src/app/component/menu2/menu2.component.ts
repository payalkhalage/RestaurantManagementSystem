import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import{MatDialog} from'@angular/material/dialog';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-menu2',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './menu2.component.html',
  styleUrl: './menu2.component.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class Menu2Component {
  menuItems: any[] = [];
  cartItems:any[]=[];
  
  selectedDish: any = null; // The selected dish for the overlay
  selectedDishQuantity: number = 1; // Initial quantity for the selected dish
  cookingRequest: string = ''; // Cooking request
  showAlert: boolean = false; // Display alert
  alertMessage: string = ''; // Message in the alert
  @ViewChild('categorySection', { static: false }) categorySection!: ElementRef;

  constructor(private menuService: MenuService,private router: Router,private http:HttpClient,public dialog:MatDialog) { }

  ngOnInit(): void {
    this.fetchMenuItems();
    
    
  }



 navigateTo(categoryId: any) {
    console.log('Navigating to category ID:', categoryId);
  
    
    const lowerCaseCategoryId = String(categoryId).toLowerCase();
  
    const categoryElement = document.getElementById(lowerCaseCategoryId);
    if (!categoryElement) {
      // console.error(Element with ID ${lowerCaseCategoryId} not found);
      return; 
    }
  
    categoryElement.scrollIntoView({ behavior: 'smooth' });
  }
  

backToCategories() {
  if (this.categorySection) {
    this.categorySection.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
}


  fetchMenuItems(): void {
    this.menuService.getMenuItems().subscribe(
      (data) => {
        this.menuItems = data;
      },
      (error) => {
        console.error('Error fetching menu items', error);
      }
    );
  }


  searchQuery: string = '';
  filteredDishes: any[] = [];
  noResultsMessage: string = '';
  suggestions: string[] = [];
  highlightedIndex: number = -1;

  

  onSearch() {
    this.filterDishes();
    this.scrollToFirstDish();
  }

  filterDishes() {
    const allDishes = this.menuItems.flatMap(category => category.dishes);
    this.filteredDishes = allDishes.filter(item =>
      item.dishName.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
    this.noResultsMessage = this.filteredDishes.length === 0 ? 'No dishes found.' : '';
    this.scrollToFirstDish();
  }

  scrollToFirstDish() {
    setTimeout(() => {
      if (this.filteredDishes.length > 0) {
        const firstDishElement = document.getElementById('dish-0');
        if (firstDishElement) {
          firstDishElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, 0);
  }

  updateSuggestions() {
    if (this.searchQuery.trim() !== '') {
      const allDishes = this.menuItems.flatMap(category => category.dishes);
      this.suggestions = allDishes
        .map(item => item.dishName)
        .filter(name => name.toLowerCase().startsWith(this.searchQuery.toLowerCase()));
    } else {
      this.suggestions = [];
    }
    this.highlightedIndex = -1;
  }

  onKeyup(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      if (this.highlightedIndex >= 0) {
        this.selectSuggestion(this.highlightedIndex);
      } else {
        this.onSearch();
      }
    } else if (event.key === 'ArrowDown') {
      if (this.highlightedIndex < this.suggestions.length - 1) {
        this.highlightedIndex++;
        this.scrollToHighlighted(); 
      }
      event.preventDefault();
    } else if (event.key === 'ArrowUp') {
      if (this.highlightedIndex > 0) {
        this.highlightedIndex--;
        this.scrollToHighlighted(); 
      }
      event.preventDefault();
    } else {
      this.updateSuggestions();
      this.highlightedIndex = -1;
    }
  }

  scrollToHighlighted() {
    const suggestionList = document.querySelector('.suggestions ul');
    const highlightedItem = suggestionList?.children[this.highlightedIndex] as HTMLElement;
    if (highlightedItem) {
      highlightedItem.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }

  selectSuggestion(index: number) {
    this.searchQuery = this.suggestions[index];
    this.filterDishes();
    this.suggestions = [];
    this.highlightedIndex = -1;
  }

  clearSearch() {
    this.searchQuery = '';
    this.filteredDishes = [];
    this.suggestions = [];
    this.noResultsMessage = '';
    this.highlightedIndex = -1;
  }

  // View details of the selected dish in the overlay
  viewDetails(dish: any) {
    this.selectedDish = dish;
    this.selectedDishQuantity=1; // Set selected dish for the overlay
  }

  // Close the overlay
  closeOverlay() {
    this.selectedDish = null;
  }

  // Increment dish quantity
  incrementQuantity() {
    this.selectedDishQuantity++;
  }

  // Decrement dish quantity, but not below 1
  decrementQuantity() {
    if (this.selectedDishQuantity > 1) {
      this.selectedDishQuantity--;
    }
  }

  // Add dish to cart
  addToCart(dish: any) {
    const cartItem = {
      dish: dish,
      quantity: this.selectedDishQuantity,
      cookingRequest: this.cookingRequest
    };

    // Call the service to add the item to the cart
    console.log('Adding to cart:', cartItem);
    this.alertMessage = `${dish.dishName} has been added to the cart.`;
    this.showAlert = true;

    // Reset values after adding to the cart
    this.selectedDishQuantity = 1;
    this.cookingRequest = '';

    // Hide the alert after 5 seconds
    setTimeout(() => {
      this.showAlert = false;
    }, 5000);

    this.closeOverlay();
  }


  
}