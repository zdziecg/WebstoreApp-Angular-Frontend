import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../model/product';

@Injectable({providedIn: 'root'})
export class ProductServiceService {
  constructor(private http: HttpClient) {}

  getAllProducts() { return this.http.get<Product[]>('/products/all'); }

  getProductById(index: string) {
    return this.http.get<Product>('/products', {params: {index}});
  }

  getProductsByCategory(category: string) {
    return this.http.get<Product[]>('/products/category', {params: {category}});
  }
}
