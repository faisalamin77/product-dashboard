import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductAddModal } from './product-add-modal';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { MODAL_DATA } from '../../../../shared/ui/modal/modal.tokens';

describe('ProductAddModal', () => {
  let component: ProductAddModal;
  let fixture: ComponentFixture<ProductAddModal>;
  let modalRef: ModalRef;

  beforeEach(async () => {
    modalRef = new ModalRef();

    await TestBed.configureTestingModule({
      imports: [ProductAddModal],
      providers: [
        { provide: MODAL_DATA, useValue: undefined },
        { provide: ModalRef, useValue: modalRef },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductAddModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
