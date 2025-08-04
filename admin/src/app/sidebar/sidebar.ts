import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive]
})
export class SidebarComponent {
  isCollapsed = false;

  @Output() sidebarToggled = new EventEmitter<boolean>();

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.sidebarToggled.emit(this.isCollapsed);
  }

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'fa-tachometer-alt', route: '/dashboard' },
    { label: 'Products', icon: 'fa-box', route: '/products' },
    { label: 'Users', icon: 'fa-users', route: '/users' },
    { label: 'Orders', icon: 'fa-shopping-cart', route: '/orders' },
    { label: 'Cashout', icon: 'fa-wallet', route: '/cashout' },
    { label: 'Clips', icon: 'fa-video', route: '/clips' },
    { label: 'Linkable', icon: 'fa-link', route: '/linkable' },
    { label: 'Transfers', icon: 'fa-exchange-alt', route: '/transfers' }
  ];
}
