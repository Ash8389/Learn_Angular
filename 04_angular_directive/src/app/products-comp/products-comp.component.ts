import { Component } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-products-comp',
  imports: [NgStyle],
  templateUrl: './products-comp.component.html',
  styleUrl: './products-comp.component.css',
})
export class ProductsCompComponent {
  products = [
    { id: 1, name: 'Laptop', price: 50000, inStock: true },
    { id: 2, name: 'Mobile', price: 20000, inStock: false },
    { id: 3, name: 'Mouse', price: 800, inStock: true },
  ];
}
