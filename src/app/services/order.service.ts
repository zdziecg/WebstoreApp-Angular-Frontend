import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Order } from '../model/order';
import { CartItem } from '../model/cartItem';

@Injectable({providedIn: 'root'})
export class OrderService {
  constructor(private http: HttpClient) {}

  list() { return this.http.get<Order[]>('/orders/list'); }

  get(id: number) {
    return this.list().pipe(map(orders => orders.find(order => order.id === id)));
  }

  create(items: CartItem[]) {
    const productOrders = items.map(({product, quantity}) => ({
      product: {productId: product.productId}, quantity
    }));
    return this.http.post<Order>('/orders', {productOrders});
  }
}
