import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DecimalPipe, NgClass, TitleCasePipe} from '@angular/common';

interface Clip {
  id: string;
  title: string;
  creator: string;
  views: number;
  uploadDate: string;
  status: string;
  thumbnail: string;
}

@Component({
  selector: 'app-clips',
  templateUrl: './clips.html',
  imports: [
    FormsModule,
    DecimalPipe,
    NgClass,
    TitleCasePipe
  ],
  styleUrls: ['./clips.css']
})
export class Clips {
  clips: Clip[] = [
    {
      id: '#CLIP-1001',
      title: 'My Awesome Video',
      creator: 'John Doe',
      views: 1245,
      uploadDate: '2023-05-10',
      status: 'approved',
      thumbnail: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: '#CLIP-1002',
      title: 'Tutorial Series',
      creator: 'Alice Smith',
      views: 3421,
      uploadDate: '2023-05-08',
      status: 'approved',
      thumbnail: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: '#CLIP-1003',
      title: 'New Product Review',
      creator: 'Bob Johnson',
      views: 876,
      uploadDate: '2023-05-05',
      status: 'pending',
      thumbnail: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
  ];

  filteredClips: Clip[] = [];
  searchQuery = '';
  selectedStatus = '';
  showClipModal = false;
  currentClip: Clip = {
    id: '',
    title: '',
    creator: '',
    views: 0,
    uploadDate: '',
    status: 'pending',
    thumbnail: ''
  };

  constructor() {
    this.filteredClips = [...this.clips];
  }

  filterClips() {
    this.filteredClips = this.clips.filter(clip => {
      const matchesSearch = clip.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        clip.creator.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || clip.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  openClipModal() {
    this.currentClip = {
      id: '',
      title: '',
      creator: '',
      views: 0,
      uploadDate: '',
      status: 'pending',
      thumbnail: ''
    };
    this.showClipModal = true;
  }

  closeClipModal() {
    this.showClipModal = false;
  }

  saveClip() {
    if (!this.currentClip.title || !this.currentClip.creator || !this.currentClip.uploadDate) {
      alert('Please fill in all required fields.');
      return;
    }
    
    this.currentClip.id = '#CLIP-' + (this.clips.length + 1001);
    this.currentClip.views = 0;
    this.clips.push({...this.currentClip});
    this.filterClips();
    this.closeClipModal();
  }

  updateClipStatus(clip: Clip, status: string) {
    clip.status = status;
    this.filterClips();
  }

  deleteClip(clip: Clip) {
    this.clips = this.clips.filter(c => c.id !== clip.id);
    this.filterClips();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
