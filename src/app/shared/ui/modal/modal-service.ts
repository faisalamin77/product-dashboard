import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injector,
  Service,
  Type,
} from '@angular/core';

import { DOCUMENT } from '@angular/common';

import { Modal } from './modal';
import { ModalRef } from './modal-ref';
import { ModalConfig } from './modal-config';
import { MODAL_CONFIG, MODAL_DATA } from './modal.tokens';

@Service()
export class ModalService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(Injector);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);

  open<TComponent, TData = unknown, TResult = void>(
    component: Type<TComponent>,
    data?: TData,
    config: ModalConfig = {},
  ): ModalRef<TResult> {
    const modalRef = new ModalRef<TResult>();

    const modalInjector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: ModalRef, useValue: modalRef },
        { provide: MODAL_DATA, useValue: data },
        { provide: MODAL_CONFIG, useValue: config },
      ],
    });

    let containerRef: ComponentRef<Modal> | undefined;
    let hostElement: HTMLElement | undefined;
    let isAttached = false;

    const cleanup = (): void => {
      try {
        if (containerRef) {
          const dialog = hostElement?.querySelector('dialog');

          if (dialog?.open) {
            dialog.close();
          }

          if (isAttached) {
            this.appRef.detachView(containerRef.hostView);
          }

          containerRef.destroy();
        }
      } finally {
        hostElement?.remove();
        modalInjector.destroy();
      }
    };

    try {
      // Create the generic modal container
      containerRef = createComponent(Modal, {
        environmentInjector: this.environmentInjector,
        elementInjector: modalInjector,
      });

      hostElement = containerRef.location.nativeElement;

      // Attach the container to the application
      this.appRef.attachView(containerRef.hostView);
      isAttached = true;

      // Append the modal to the document body
      this.document.body.appendChild(hostElement!);

      // Initialise the container and its view queries
      containerRef.changeDetectorRef.detectChanges();

      // Dynamically create the feature component
      containerRef.instance.content().createComponent(component, {
        injector: modalInjector,
        environmentInjector: this.environmentInjector,
      });

      // Render the dynamically created content
      containerRef.changeDetectorRef.detectChanges();

      // Open the native dialog
      containerRef.instance.open();
    } catch (error) {
      cleanup();
      throw error;
    }

    // Clean up when the modal is closed
    modalRef.afterClosed$.subscribe(() => cleanup());

    return modalRef;
  }
}
