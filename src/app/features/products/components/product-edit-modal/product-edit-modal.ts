import { Component, inject, signal } from '@angular/core';
import { ModalHeader } from '../../../../shared/ui/modal/modal-header/modal-header';
import { ModalBody } from '../../../../shared/ui/modal/modal-body/modal-body';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { injectModalData } from '../../../../shared/ui/modal/modal.tokens';
import { ProductForm } from '../product-form/product-form';
import { Product } from '../../models/product';
import { ProductFormModel } from '../../models/product-form.model';
import { ProductEditPresenter } from './product-edit-presenter';

@Component({
  selector: 'app-product-edit-modal',
  imports: [ModalHeader, ModalBody, ProductForm],
  templateUrl: './product-edit-modal.html',
  styleUrl: './product-edit-modal.scss',
  host: {
    class: 'flex flex-col min-h-0 max-h-[90dvh]',
  },
  providers: [ProductEditPresenter],
})
export class ProductEditModal {
  readonly presenter = inject(ProductEditPresenter);

  readonly #modalRef = inject(ModalRef);

  protected readonly product = injectModalData<Product>();

  protected readonly categories = this.presenter.categories;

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

    this.presenter.updateProduct(updatedProduct.id, updatedProduct).subscribe({
      next: (updateProduct) => {
        this.#modalRef.close(updateProduct);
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
