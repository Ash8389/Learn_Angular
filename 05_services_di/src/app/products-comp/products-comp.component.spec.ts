import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsCompComponent } from './products-comp.component';

describe('ProductsCompComponent', () => {
  let component: ProductsCompComponent;
  let fixture: ComponentFixture<ProductsCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsCompComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
