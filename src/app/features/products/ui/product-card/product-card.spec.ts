import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import { Product } from '../../models/product';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;

  const mockProduct = {
    id: 1,
    title: 'Test Product',
    description: 'Test description',
    category: 'beauty',
    price: 19.99,
    discountPercentage: 0,
    rating: 4.5,
    stock: 10,
    thumbnail: 'test.png',
    images: [],
  } as unknown as ProductCard;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);

    fixture.componentRef.setInput('product', mockProduct);

    fixture.detectChanges();
  });

  it('should display the product title', () => {
    expect(fixture.nativeElement.textContent).toContain('Test Product');
  });

  it('should display the product price', () => {
    expect(fixture.nativeElement.textContent).toContain('$19.99');
  });

  it('should display the product image', () => {
    const image = fixture.nativeElement.querySelector('img');

    expect(image.getAttribute('src')).toBe('test.png');
    expect(image.getAttribute('alt')).toBe('Test Product');
  });
});
