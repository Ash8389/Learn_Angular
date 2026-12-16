import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products-comp',
  imports: [],
  templateUrl: './products-comp.component.html',
  styleUrl: './products-comp.component.css',
})
export class ProductsCompComponent {
  products: any[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }
}
