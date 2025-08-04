import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, NgClass } from '@angular/common';
import {SidebarComponent} from '../sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, NgClass, SidebarComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  activeTab = 'orders';

  stats = [
    { label: 'Total Users', value: '1,245' },
    { label: 'Pending Orders', value: '42' },
    { label: 'New Clips', value: '87' },
    { label: 'Total Revenue', value: '$12,456' }
  ];

  tabs = [
    { id: 'orders', label: 'Orders' },
    { id: 'users', label: 'Users' }
  ];

  orders = [
    { id: '#1234', customer: 'John Doe', date: '2023-05-15', amount: 125.99, status: 'completed' },
    { id: '#1235', customer: 'Jane Smith', date: '2023-05-16', amount: 89.5, status: 'pending' },
    { id: '#1236', customer: 'Robert Johnson', date: '2023-05-17', amount: 234.0, status: 'completed' }
  ];

  users = [
    { name: 'John Doe', email: 'john@example.com', joined: '2023-01-15', status: 'active' },
    { name: 'Jane Smith', email: 'jane@example.com', joined: '2023-02-20', status: 'active' },
    { name: 'Robert Johnson', email: 'robert@example.com', joined: '2023-03-10', status: 'inactive' }
  ];

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
