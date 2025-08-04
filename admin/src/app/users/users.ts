import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgClass, TitleCasePipe} from '@angular/common';

interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
  status: string;
  joined: string;
  lastActive: string;
}

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  styleUrls: ['./users.css'],
  imports: [
    FormsModule,
    TitleCasePipe,
    NgClass
  ]
})
export class Users {
  users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
      status: 'active',
      joined: '2023-01-15',
      lastActive: '2023-05-14'
    },
    {
      id: 2,
      name: 'Alice Smith',
      email: 'alice@example.com',
      role: 'user',
      status: 'suspended',
      joined: '2023-03-10',
      lastActive: '2023-05-10'
    }
  ];

  filteredUsers: User[] = [];
  searchQuery = '';
  selectedStatus = '';

  showUserModal = false;
  showDeleteModal = false;
  editingUser = false;
  currentUser: User = this.createEmptyUser();
  userToDelete: User | null = null;

  constructor() {
    this.filteredUsers = [...this.users];
  }

  createEmptyUser(): User {
    return {
      name: '',
      email: '',
      role: 'user',
      status: 'active',
      joined: new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString().split('T')[0]
    };
  }

  filterUsers() {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || user.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  openUserModal() {
    this.currentUser = this.createEmptyUser();
    this.editingUser = false;
    this.showUserModal = true;
  }

  editUser(user: User) {
    this.currentUser = { ...user };
    this.editingUser = true;
    this.showUserModal = true;
  }

  closeUserModal() {
    this.showUserModal = false;
  }

  saveUser() {
    if (this.editingUser) {
      const index = this.users.findIndex(u => u.id === this.currentUser.id);
      if (index !== -1) {
        this.users[index] = { ...this.currentUser };
      }
    } else {
      const newId = Math.max(...this.users.map(u => u.id ?? 0)) + 1;
      this.users.push({ ...this.currentUser, id: newId });
    }
    this.filterUsers();
    this.closeUserModal();
  }

  toggleUserStatus(user: User) {
    user.status = user.status === 'active' ? 'suspended' : 'active';
  }

  openDeleteModal(user: User) {
    this.userToDelete = user;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

  confirmDelete() {
    if (this.userToDelete) {
      this.users = this.users.filter(u => u.id !== this.userToDelete?.id);
      this.filterUsers();
    }
    this.closeDeleteModal();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
