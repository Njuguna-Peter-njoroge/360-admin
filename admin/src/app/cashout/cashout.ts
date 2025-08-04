import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, NgClass, TitleCasePipe } from '@angular/common';

interface Cashout {
  id: string;
  user: string;
  amount: number;
  method: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-cashout',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrencyPipe,
    NgClass,
    TitleCasePipe
  ],
  templateUrl: './cashout.html',
  styleUrls: ['./cashout.css']
})
export class CashoutComponent implements OnInit {
  cashouts: Cashout[] = [];
  filteredCashouts: Cashout[] = [];
  searchQuery = '';
  selectedStatus = '';
  loading = false;
  error: string | null = null;

  constructor() {}

  ngOnInit() {
    this.loadCashouts();
  }

  loadCashouts() {
    this.loading = true;
    this.error = null;
    
    // Mock data - replace with actual API call
    setTimeout(() => {
      const mockData: Cashout[] = [
        { id: '#CASH-1001', user: 'John Doe', amount: 250.00, method: 'PayPal', date: '2024-01-14', status: 'pending' },
        { id: '#CASH-1002', user: 'Alice Smith', amount: 150.00, method: 'Bank Transfer', date: '2024-01-13', status: 'approved' },
        { id: '#CASH-1003', user: 'Bob Johnson', amount: 300.00, method: 'PayPal', date: '2024-01-12', status: 'rejected' },
        { id: '#CASH-1004', user: 'Emily Davis', amount: 175.00, method: 'Bank Transfer', date: '2024-01-11', status: 'pending' },
        { id: '#CASH-1005', user: 'Michael Wilson', amount: 500.00, method: 'PayPal', date: '2024-01-10', status: 'pending' }
      ];
      
      this.cashouts = mockData;
      this.filteredCashouts = [...this.cashouts];
      this.loading = false;
    }, 500);
  }

  filterCashouts() {
    this.filteredCashouts = this.cashouts.filter(cashout => {
      const matchesSearch = cashout.user.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        cashout.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        cashout.method.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || cashout.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  updateCashoutStatus(cashout: Cashout, status: string) {
    if (!confirm(`Are you sure you want to ${status} this cashout request?`)) {
      return;
    }

    // Update status locally - replace with actual API call
    const index = this.cashouts.findIndex(c => c.id === cashout.id);
    if (index !== -1) {
      this.cashouts[index].status = status;
      this.filterCashouts();
    }
  }

  getInitials(name: string): string {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
