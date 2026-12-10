import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Modal } from './modal';
import { MODAL_CONFIG } from './modal.tokens';
import { ModalRef } from './modal-ref';

describe('Modal', () => {
  let component: Modal;
  let fixture: ComponentFixture<Modal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modal],
      providers: [
        { provide: ModalRef, useValue: new ModalRef() },
        {
          provide: MODAL_CONFIG,
          useValue: {
            size: 'lg',
            closeOnBackdrop: true,
            closeOnEscape: true,
            ariaLabel: 'Test dialog',
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Modal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
