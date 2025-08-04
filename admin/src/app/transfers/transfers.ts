import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CurrencyPipe, NgClass, TitleCasePipe} from '@angular/common';

interface Transfer {
  id: string;
  from: string;
  to: string;
  amount: number;
  date: string;
  status: string;
}

@Component({
  selector: 'app-transfers',
  templateUrl: './transfers.html',
  imports: [
    FormsModule,
    CurrencyPipe,
    TitleCasePipe,
    NgClass
  ],
  styleUrls: ['./transfers.css']
})
export class Transfers {
  transfers: Transfer[] = [
    {
      id: '#TRF-1001',
      from: 'John Doe',
      to: 'Alice Smith',
      amount: 150.00,
      date: '2023-05-12',
      status: 'completed'
    },
    {
      id: '#TRF-1002',
      from: 'Bob Johnson',
      to: 'Emily Davis',
      amount: 200.00,
      date: '2023-05-11',
      status: 'pending'
    },
    {
      id: '#TRF-1003',
      from: 'Alice Smith',
      to: 'John Doe',
      amount: 75.00,
      date: '2023-05-10',
      status: 'failed'
    }
  ];

  filteredTransfers: Transfer[] = [];
  searchQuery = '';
  selectedStatus = '';

  constructor() {
    this.filteredTransfers = [...this.transfers];
  }

  filterTransfers() {
    this.filteredTransfers = this.transfers.filter(transfer => {
      const matchesSearch = transfer.from.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        transfer.to.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        transfer.id.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || transfer.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  cancelTransfer(transfer: Transfer) {
    transfer.status = 'failed';
    this.filterTransfers();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
