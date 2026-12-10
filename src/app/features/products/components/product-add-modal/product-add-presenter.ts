import { inject, Injectable, signal } from '@angular/core';
import { ProductApi } from '../../data-access/product-api';
import { ProductFormModel } from '../../models/product-form.model';
import { catchError, defer, finalize, Observable, throwError } from 'rxjs';
import { Product } from '../../models/product';

@Injectable()
export class ProductAddPresenter {
  readonly #productApi = inject(ProductApi);
  readonly #isSaving = signal(false);
  readonly #error = signal<string | null>(null);

  readonly categories = this.#productApi.categories;
  readonly isSaving = this.#isSaving.asReadonly();
  readonly error = this.#error.asReadonly();

  createProduct(product: ProductFormModel): Observable<Product> {
    return defer(() => {
      this.#isSaving.set(true);
      this.#error.set(null);

      return this.#productApi.createProduct(product).pipe(
        catchError((error) => {
          this.#error.set('Unable to create product. Please try again.');
          return throwError(() => error);
        }),
        finalize(() => this.#isSaving.set(false)),
      );
    });
  }
}
