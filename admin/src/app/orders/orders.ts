import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CurrencyPipe, NgClass, TitleCasePipe} from '@angular/common';

interface Order {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: string;
}

@Component({
  selector: 'app-orders',
  templateUrl: './orders.html',
  imports: [
    FormsModule,
    CurrencyPipe,
    NgClass,
    TitleCasePipe
  ],
  styleUrls: ['./orders.css']
})
export class Orders{
  orders: Order[] = [
    { id: '#ORD-1001', customer: 'John Doe', date: '2023-05-15', amount: 129.99, status: 'completed' },
    { id: '#ORD-1002', customer: 'Alice Smith', date: '2023-05-14', amount: 89.95, status: 'pending' },
    { id: '#ORD-1003', customer: 'Bob Johnson', date: '2023-05-13', amount: 199.99, status: 'completed' },
    { id: '#ORD-1004', customer: 'Emily Davis', date: '2023-05-12', amount: 59.99, status: 'cancelled' }
  ];

  filteredOrders: Order[] = [];
  searchQuery = '';
  selectedStatus = '';

  constructor() {
    this.filteredOrders = [...this.orders];
  }

  filterOrders() {
    this.filteredOrders = this.orders.filter(order => {
      const matchesSearch = order.customer.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || order.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  cancelOrder(order: Order) {
    order.status = 'cancelled';
    this.filterOrders();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
