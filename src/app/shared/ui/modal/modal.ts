import {
  Component,
  computed,
  ElementRef,
  inject,
  viewChild,
  ViewContainerRef,
} from '@angular/core';

import { ModalRef } from './modal-ref';
import { MODAL_CONFIG } from './modal.tokens';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  private readonly modalRef = inject(ModalRef);
  private readonly config = inject(MODAL_CONFIG);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly content = viewChild.required('content', {
    read: ViewContainerRef,
  });

  protected readonly ariaLabel = this.config.ariaLabel ?? 'Dialog';

  protected readonly sizeClass = computed(() => {
    switch (this.config.size) {
      case 'sm':
        return 'max-w-sm';
      case 'md':
        return 'max-w-lg';
      case 'xl':
        return 'max-w-5xl';
      case 'lg':
      default:
        return 'max-w-2xl';
    }
  });

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected onCancel(event: Event): void {
    event.preventDefault();

    if (this.config.closeOnEscape !== false) {
      this.modalRef.close();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (this.config.closeOnBackdrop !== false && event.target === this.dialog().nativeElement) {
      this.modalRef.close();
    }
  }
}
