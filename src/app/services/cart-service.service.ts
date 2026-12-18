import { Injectable } from '@angular/core';
import { Product } from '../model/product';
import { CartItem } from '../model/cartItem';

@Injectable({providedIn: 'root'})
export class CartServiceService {
  items: CartItem[] = [];

  get itemCount() { return this.items.reduce((sum, item) => sum + item.quantity, 0); }
  get cartPrice() { return this.items.reduce((sum, item) => sum + item.itemTotal, 0); }

  addLine(product: Product) {
    const line = this.items.find(item => item.product.productId === product.productId);
    this.updateQuantity(product, line ? line.quantity + 1 : 1);
  }

  updateQuantity(product: Product, value: string | number) {
    const quantity = Number(value);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      this.removeItem(product.productId);
      return;
    }
    const index = this.items.findIndex(item => item.product.productId === product.productId);
    const line = new CartItem(product, quantity);
    if (index < 0) { this.items.push(line); } else { this.items[index] = line; }
  }

  removeItem(id: number) { this.items = this.items.filter(line => line.product.productId !== id); }
  clear() { this.items = []; }
}
