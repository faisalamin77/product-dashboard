import { inject, Injectable, signal } from '@angular/core';
import { ProductApi } from '../../data-access/product-api';
import { ProductFormModel } from '../../models/product-form.model';
import { Product } from '../../models/product';
import { catchError, defer, finalize, Observable, throwError } from 'rxjs';

@Injectable()
export class ProductEditPresenter {
  readonly #productApi = inject(ProductApi);
  readonly #isSaving = signal(false);
  readonly #error = signal<string | null>(null);

  readonly categories = this.#productApi.categories;
  readonly isSaving = this.#isSaving.asReadonly();
  readonly error = this.#error.asReadonly();

  updateProduct(id: number, product: ProductFormModel): Observable<Product> {
    return defer(() => {
      this.#isSaving.set(true);
      this.#error.set(null);

      return this.#productApi.updateProduct(id, product).pipe(
        catchError((error) => {
          this.#error.set('Unable to update product. Please try again.');

          return throwError(() => error);
        }),
        finalize(() => this.#isSaving.set(false)),
      );
    });
  }
}
