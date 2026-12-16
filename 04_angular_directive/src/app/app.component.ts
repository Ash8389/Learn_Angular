import { Component } from '@angular/core';

import { ProductsCompComponent } from './products-comp/products-comp.component';

@Component({
  selector: 'app-root',
  imports: [ProductsCompComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = '04_angular_directive';
}
