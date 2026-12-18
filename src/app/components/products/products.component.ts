import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../model/product';
import { ProductServiceService } from '../../services/product-service.service';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  products: Product[] = [];
  config = {itemsPerPage: 6, currentPage: 1};
  error = false;

  constructor(private service: ProductServiceService, private cart: CartServiceService, private router: Router) {
    this.load();
  }

  load(category?: string) {
    this.error = false;
    const source = category ? this.service.getProductsByCategory(category) : this.service.getAllProducts();
    source.subscribe(products => {
      this.products = products;
      this.config.currentPage = 1;
    }, () => this.error = true);
  }

  addProductToCart(product: Product) {
    this.cart.addLine(product);
    this.router.navigateByUrl('/cart-details');
  }
}
