import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductEditModal } from './product-edit-modal';
import { MODAL_DATA } from '../../../../shared/ui/modal/modal.tokens';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { Product } from '../../models/product';

describe('ProductEditModal', () => {
  let component: ProductEditModal;
  let fixture: ComponentFixture<ProductEditModal>;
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
      imports: [ProductEditModal],
      providers: [
        { provide: MODAL_DATA, useValue: mockProduct },
        { provide: ModalRef, useValue: modalRef },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductEditModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
