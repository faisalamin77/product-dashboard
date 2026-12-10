import { Component, inject, signal } from '@angular/core';

import { ModalHeader } from '../../../../shared/ui/modal/modal-header/modal-header';

import { ModalBody } from '../../../../shared/ui/modal/modal-body/modal-body';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { ProductForm } from '../product-form/product-form';
import { ProductFormModel } from '../../models/product-form.model';
import { ProductApi } from '../../data-access/product-api';

@Component({
  selector: 'app-product-add-modal',
  imports: [ModalHeader, ModalBody, ProductForm],
  templateUrl: './product-add-modal.html',
  styleUrl: './product-add-modal.scss',
  host: {
    class: 'flex flex-col min-h-0 max-h-[90dvh]',
  },
})
export class ProductAddModal {
  readonly #modalRef = inject(ModalRef);
  readonly #productApi = inject(ProductApi);

  protected readonly categories = this.#productApi.categories;
  protected readonly isSaving = signal(false);

  protected addProduct(product: ProductFormModel): void {
    console.log('New product:', product);
  }

  protected close(): void {
    this.#modalRef.close();
  }
}
