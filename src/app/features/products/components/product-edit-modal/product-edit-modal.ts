import { Component, inject, signal } from '@angular/core';
import { ModalHeader } from '../../../../shared/ui/modal/modal-header/modal-header';
import { ModalBody } from '../../../../shared/ui/modal/modal-body/modal-body';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { injectModalData } from '../../../../shared/ui/modal/modal.tokens';
import { ProductForm } from '../product-form/product-form';
import { Product } from '../../models/product';
import { ProductFormModel } from '../../models/product-form.model';
import { ProductApi } from '../../data-access/product-api';

@Component({
  selector: 'app-product-edit-modal',
  imports: [ModalHeader, ModalBody, ProductForm],
  templateUrl: './product-edit-modal.html',
  styleUrl: './product-edit-modal.scss',
  host: {
    class: 'flex flex-col min-h-0 max-h-[90dvh]',
  },
})
export class ProductEditModal {
  readonly #modalRef = inject(ModalRef);
  readonly #productApi = inject(ProductApi);

  protected readonly product = injectModalData<Product>();

  protected readonly categories = this.#productApi.categories;
  protected readonly isSaving = signal(false);

  protected readonly initialValue: ProductFormModel = {
    title: this.product.title,
    description: this.product.description,
    category: this.product.category,
    price: this.product.price,
    stock: this.product.stock,
    discountPercentage: this.product.discountPercentage,
    rating: this.product.rating,
    thumbnail: this.product.thumbnail,
  };

  protected updateProduct(value: ProductFormModel): void {
    const updatedProduct: Product = {
      ...this.product,
      ...value,
    };

    console.log('Updated product:', updatedProduct);
  }

  protected close(): void {
    this.#modalRef.close();
  }
}
