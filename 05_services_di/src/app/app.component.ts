import { Component } from '@angular/core';

import { ProductsCompComponent } from './products-comp/products-comp.component';
import { StudentsCompComponent } from './students-comp/students-comp.component';

@Component({
  selector: 'app-root',
  imports: [ProductsCompComponent, StudentsCompComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = '05_services_di';
}
