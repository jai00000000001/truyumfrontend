import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    const savedCart = localStorage.getItem('cart');
    this.cartItems = savedCart ? JSON.parse(savedCart) : [];
  }

  
  removeItem(index: number) {
    this.cartItems.splice(index, 1); 
    localStorage.setItem('cart', JSON.stringify(this.cartItems)); 
  }

  placeOrder() {
    localStorage.removeItem('cart'); 
    this.router.navigate(['/order-placed']); 
  }
}
