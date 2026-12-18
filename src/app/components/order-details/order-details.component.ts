import { Component } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Order } from '../../model/order';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html'
})
export class OrderDetailsComponent {
  order: Order;
  error = false;

  constructor(service: OrderService, route: ActivatedRoute) {
    service.get(Number(route.snapshot.params.id)).subscribe(result => {
      this.order = result;
      this.error = !result;
    }, () => this.error = true);
  }
}
