import { Component, inject } from '@angular/core';
import { ModalRef } from '../modal-ref';

@Component({
  imports: [],
  selector: 'app-modal-header',
  styleUrl: './modal-header.scss',
  templateUrl: './modal-header.html',
  host: {
    class: 'block shrink-0',
  },
})
export class ModalHeader {
  protected readonly modalRef = inject(ModalRef);
}
