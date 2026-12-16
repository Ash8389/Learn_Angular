import { Component } from '@angular/core';
import { ProductsService } from '../../services/products.service';

import { Product } from './product.model';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  products: Product[] = [];

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log(data);

        this.products = data.products;
      },

      error: (error) => {
        console.log(error);
      },
    });
  }
}
