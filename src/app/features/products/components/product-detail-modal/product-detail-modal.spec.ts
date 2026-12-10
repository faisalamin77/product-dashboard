import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ProductDetailModal } from './product-detail-modal';
import { Product } from '../../models/product';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { MODAL_DATA } from '../../../../shared/ui/modal/modal.tokens';

describe('ProductDetailModal', () => {
  let component: ProductDetailModal;
  let fixture: ComponentFixture<ProductDetailModal>;
  let modalRef: ModalRef;

  const mockProduct = {
    id: 137,
    title: 'American Football',
    description: 'A classic ball used in American football games.',
    category: 'sports-accessories',
    price: 19.99,
    discountPercentage: 4.93,
    rating: 4.91,
    stock: 53,
    thumbnail: 'football.png',
    images: ['football.png'],
  } as unknown as Product;

  beforeEach(async () => {
    modalRef = new ModalRef();

    await TestBed.configureTestingModule({
      imports: [ProductDetailModal],
      providers: [
        { provide: MODAL_DATA, useValue: mockProduct },
        { provide: ModalRef, useValue: modalRef },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the product title', () => {
    expect(fixture.nativeElement.textContent).toContain(mockProduct.title);
  });

  it('should display the product price', () => {
    expect(fixture.nativeElement.textContent).toContain('$19.99');
  });

  it('should display the product description', () => {
    expect(fixture.nativeElement.textContent).toContain(mockProduct.description);
  });

  it('should display the product stock', () => {
    expect(fixture.nativeElement.textContent).toContain('53 units');
  });

  it('should display in stock status', () => {
    expect(fixture.nativeElement.textContent).toContain('In stock');
  });

  it('should render the product image', () => {
    const image = fixture.nativeElement.querySelector('img');

    expect(image).not.toBeNull();
    expect(image.getAttribute('src')).toBe(mockProduct.thumbnail);
    expect(image.getAttribute('alt')).toBe(mockProduct.title);
  });

  it('should close the modal when the footer button is clicked', () => {
    const closeSpy = vi.spyOn(modalRef, 'close');

    const button = fixture.nativeElement.querySelector(
      'app-modal-footer button',
    ) as HTMLButtonElement;

    button.click();

    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
