import { computed, inject, Injectable, Service } from '@angular/core';
import { ProductApi } from '../../data-access/product-api';

@Injectable()
export class ProductSummaryPresenter {
  readonly #productApi = inject(ProductApi);
  readonly #products = computed(() => this.#productApi.products()?.products ?? []);

  readonly totalProducts = computed(() => this.#productApi.products()?.total ?? 0);

  readonly totalCategories = computed(() => this.#productApi.categories()?.length ?? 0);

  readonly averagePrice = computed(() => {
    const products = this.#products();

    if (!products.length) {
      return 0;
    }
    return products.reduce((total, product) => total + product.price, 0) / products.length;
  });

  readonly averageRating = computed(() => {
    const products = this.#products();

    if (!products.length) {
      return 0;
    }

    return products.reduce((total, product) => total + product.rating, 0) / products.length;
  });

  readonly isLoading = computed(() => this.#productApi.productsResource.isLoading());
}
