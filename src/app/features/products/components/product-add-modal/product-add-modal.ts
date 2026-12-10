import { Component, inject, signal } from '@angular/core';

import { ModalHeader } from '../../../../shared/ui/modal/modal-header/modal-header';

import { ModalBody } from '../../../../shared/ui/modal/modal-body/modal-body';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { ProductForm } from '../product-form/product-form';
import { ProductFormModel } from '../../models/product-form.model';
import { ProductApi } from '../../data-access/product-api';
import { ProductAddPresenter } from './product-add-presenter';

@Component({
  selector: 'app-product-add-modal',
  imports: [ModalHeader, ModalBody, ProductForm],
  templateUrl: './product-add-modal.html',
  styleUrl: './product-add-modal.scss',
  host: {
    class: 'flex flex-col min-h-0 max-h-[90dvh]',
  },
  providers: [ProductAddPresenter],
})
export class ProductAddModal {
  readonly presenter = inject(ProductAddPresenter);
  readonly categories = this.presenter.categories;

  readonly #modalRef = inject(ModalRef);

  protected addProduct(product: ProductFormModel): void {
    if (this.presenter.isSaving()) return;

    this.presenter.createProduct(product).subscribe({
      next: (createdProduct) => {
        this.#modalRef.close(createdProduct);
      },
      error: () => {
        // Error state is handled by the presenter.
      },
    });
  }

  protected close(): void {
    this.#modalRef.close();
  }
}
