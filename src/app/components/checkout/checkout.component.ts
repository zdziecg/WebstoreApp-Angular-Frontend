import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  pending = false;
  error = false;

  constructor(public cartservice: CartServiceService, private orders: OrderService, private router: Router) {}

  sendOrder() {
    if (this.pending || !this.cartservice.items.length) { return; }
    this.pending = true;
    this.error = false;
    this.orders.create(this.cartservice.items).subscribe(order => {
      this.cartservice.clear();
      this.router.navigate(['/order-details', order.id]);
    }, () => {
      this.pending = false;
      this.error = true;
    });
  }
}
