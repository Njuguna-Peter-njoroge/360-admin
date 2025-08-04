import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DecimalPipe, NgClass, TitleCasePipe} from '@angular/common';

interface Link {
  id?: string;
  title: string;
  url: string;
  clicks: number;
  created: string;
  expires: string;
  status: string;
}

@Component({
  selector: 'app-linkable',
  templateUrl: './linkable.html',
  standalone: true,
  imports: [
    FormsModule,
    DecimalPipe,
    TitleCasePipe,
    NgClass
  ],
  styleUrls: ['./linkable.css']
})
export class Linkable {
  links: Link[] = [
    {
      id: '#LINK-1001',
      title: 'Summer Sale',
      url: 'example.com/summer-sale',
      clicks: 342,
      created: '2023-05-01',
      expires: '2023-06-30',
      status: 'active'
    },
    {
      id: '#LINK-1002',
      title: 'New Collection',
      url: 'example.com/new-collection',
      clicks: 125,
      created: '2023-04-15',
      expires: '2023-05-15',
      status: 'expired'
    },
    {
      id: '#LINK-1003',
      title: 'Special Offer',
      url: 'example.com/special-offer',
      clicks: 89,
      created: '2023-05-10',
      expires: '2023-06-10',
      status: 'active'
    }
  ];

  filteredLinks: Link[] = [];
  searchQuery = '';
  selectedStatus = '';

  showModal = false;
  newLink: Omit<Link, 'id' | 'clicks' | 'created'> = {
    title: '',
    url: '',
    expires: '',
    status: 'active'
  };

  showDeleteModal = false;
  linkToDelete: Link | null = null;

  constructor() {
    this.filteredLinks = [...this.links];
  }

  filterLinks() {
    this.filteredLinks = this.links.filter(link => {
      const matchesSearch = link.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        link.url.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || link.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  deleteLink(link: Link) {
    this.links = this.links.filter(l => l.id !== link.id);
    this.filterLinks();
  }

  openAddLinkModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.resetNewLink();
  }

  resetNewLink() {
    this.newLink = {
      title: '',
      url: '',
      expires: '',
      status: 'active'
    };
  }

  addLink() {
    const newId = `#LINK-${1000 + this.links.length + 1}`;
    const today = new Date().toISOString().split('T')[0];

    const linkToAdd: Link = {
      ...this.newLink,
      id: newId,
      clicks: 0,
      created: today
    };

    this.links.push(linkToAdd);
    this.filterLinks();
    this.closeModal();
  }

  openDeleteModal(link: Link) {
    this.linkToDelete = link;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.linkToDelete = null;
  }

  confirmDelete() {
    if (this.linkToDelete) {
      this.links = this.links.filter(l => l.id !== this.linkToDelete?.id);
      this.filterLinks();
    }
    this.closeDeleteModal();
  }
}
