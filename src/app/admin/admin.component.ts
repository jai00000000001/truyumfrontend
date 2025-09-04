import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  menuItems: any[] = [];
  newItem = { name: '', description: '', price: 0, category: 'Pizza', active: true };
  private apiUrl = 'https://localhost:7208/api/menu';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchMenu();
  }

  fetchMenu() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => (this.menuItems = res),
      error: (err) => console.error('Error fetching menu', err)
    });
  }

  addMenuItem() {
    this.http.post(this.apiUrl, this.newItem).subscribe({
      next: () => {
        alert('✅ Item added');
        this.fetchMenu();
        this.newItem = { name: '', description: '', price: 0, category: 'Pizza', active: true };
      },
      error: (err) => alert('❌ Failed to add: ' + err.error)
    });
  }

  deleteMenuItem(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        alert('🗑️ Item deleted');
        this.fetchMenu();
      },
      error: (err) => alert('❌ Failed to delete: ' + err.error)
    });
  }
}
