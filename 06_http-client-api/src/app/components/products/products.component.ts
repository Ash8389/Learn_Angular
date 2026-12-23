import { Component, Type } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { FormsModule } from '@angular/forms';

import { Product } from './product.model';

type DeleteStatus = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  products: Product[] = [];
  productId: number = -1;

  deleteStatus: DeleteStatus = 'idle';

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

  deleteProduct(): void {
    if (this.productId <= 0) {
      this.deleteStatus = 'error';
      return;
    }

    this.deleteStatus = 'loading';

    this.productService.deleteProduct(this.productId).subscribe({
      next: (data) => {
        this.deleteStatus = 'success';
        console.log(data.title);
      },

      error: (err) => {
        this.deleteStatus = 'error';
        console.error(err);
      },
    });
  }
}
