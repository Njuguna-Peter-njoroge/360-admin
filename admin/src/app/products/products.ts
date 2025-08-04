import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CurrencyPipe, NgClass, TitleCasePipe} from '@angular/common';

interface Product {
  id?: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  image?: string;
  description?: string;
}

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  imports: [
    FormsModule,
    TitleCasePipe,
    CurrencyPipe,
    NgClass
  ],
  styleUrls: ['./products.css'],
  standalone: true
})
export class ProductsComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 99.99,
      stock: 45,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      description: 'High-quality wireless headphones with noise cancellation'
    },
    {
      id: 2,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 199.99,
      stock: 32,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 3,
      name: 'Running Shoes',
      category: 'Clothing',
      price: 79.99,
      stock: 0,
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
  ];

  filteredProducts: Product[] = [];
  categories: string[] = ['Electronics', 'Clothing', 'Home & Garden'];
  searchQuery = '';
  selectedCategory = '';

  showProductModal = false;
  showDeleteModal = false;
  editingProduct = false;
  currentProduct: Product = this.createEmptyProduct();
  productToDelete: Product | null = null;

  constructor() {
    this.filteredProducts = [...this.products];
  }

  createEmptyProduct(): Product {
    return {
      name: '',
      category: '',
      price: 0,
      stock: 0,
      status: 'active'
    };
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        (product.description?.toLowerCase().includes(this.searchQuery.toLowerCase()) ?? false);
      const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  openProductModal() {
    this.currentProduct = this.createEmptyProduct();
    this.editingProduct = false;
    this.showProductModal = true;
  }

  editProduct(product: Product) {
    this.currentProduct = { ...product };
    this.editingProduct = true;
    this.showProductModal = true;
  }

  closeProductModal() {
    this.showProductModal = false;
  }

  saveProduct() {
    if (this.editingProduct) {
      const index = this.products.findIndex(p => p.id === this.currentProduct.id);
      if (index !== -1) {
        this.products[index] = { ...this.currentProduct };
      }
    } else {
      const newId = Math.max(...this.products.map(p => p.id ?? 0)) + 1;
      this.products.push({ ...this.currentProduct, id: newId });
    }
    this.filterProducts();
    this.closeProductModal();
  }

  openDeleteModal(product: Product) {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

  confirmDelete() {
    if (this.productToDelete) {
      this.products = this.products.filter(p => p.id !== this.productToDelete?.id);
      this.filterProducts();
    }
    this.closeDeleteModal();
  }
}
