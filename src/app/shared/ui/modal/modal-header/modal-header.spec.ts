import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ModalHeader } from './modal-header';
import { ModalRef } from '../modal-ref';

describe('ModalHeader', () => {
  let component: ModalHeader;
  let fixture: ComponentFixture<ModalHeader>;
  let modalRef: ModalRef;

  beforeEach(async () => {
    modalRef = new ModalRef();

    await TestBed.configureTestingModule({
      imports: [ModalHeader],
      providers: [{ provide: ModalRef, useValue: modalRef }],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the modal when the close button is clicked', () => {
    const closeSpy = vi.spyOn(modalRef, 'close');

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    button.click();

    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
