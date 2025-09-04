import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {
  menuItems: any[] = [];
  private apiUrl = 'https://localhost:7208/api/menu';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => this.menuItems = res,
      error: (err) => console.error('Error fetching menu:', err)
    });
  }

  addToCart(item: any) {
    alert(`✅ Added ${item.name} to cart`);
    
  }
}
