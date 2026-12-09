import { Service, inject, computed } from '@angular/core';
import { ProductApi } from '../data-access/product-api';

@Service()
export class ProductListPresenter {
  readonly productApi = inject(ProductApi);

  readonly products = computed(
    () => this.productApi.products()?.products ?? []
  );
  readonly total = computed(() => this.productApi.products()?.total ?? 0);
  readonly totalPages = computed(() => Math.ceil(this.total() / this.productApi.pageSize()));

  readonly page = this.productApi.page;
  readonly searchQuery = this.productApi.searchQuery;
  readonly isLoading = this.productApi.productsResource.isLoading;
  readonly error = this.productApi.productsResource.error;

  search(query: string): void {
    this.productApi.search(query);
  }

  changePage(page: number): void {
    this.productApi.changePage(page);
  }
}
