import { inject, computed, Injectable } from '@angular/core';
import { ProductApi } from '../../data-access/product-api';

@Injectable()
export class ProductListPresenter {
  readonly productApi = inject(ProductApi);

  readonly products = computed(
    () => this.productApi.products()?.products ?? []
  );
  readonly total = computed(() => this.productApi.products()?.total ?? 0);
  readonly totalPages = computed(() => Math.ceil(this.total() / this.productApi.pageSize()));

  readonly page = this.productApi.page;
  readonly isLoading = this.productApi.productsResource.isLoading;
  readonly error = this.productApi.productsResource.error;
  readonly pageSize = this.productApi.pageSize;

  reload(): void {
    this.productApi.productsResource.reload();
  }

  changePage(page: number): void {
    this.productApi.changePage(page);
  }
}
