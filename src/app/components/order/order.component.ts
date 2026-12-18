import { Component } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Order } from '../../model/order';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html'
})
export class OrderComponent {
  orders: Order[];
  error = false;

  constructor(service: OrderService) {
    service.list().subscribe(result => this.orders = result.reverse(), () => this.error = true);
  }
}
