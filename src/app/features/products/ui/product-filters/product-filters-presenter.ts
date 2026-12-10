import { inject, Injectable } from '@angular/core';
import { ProductApi } from '../../data-access/product-api';
import { ProductFilters } from '../../models/product-filters';

@Injectable()
export class ProductFiltersPresenter {
  readonly #productApi = inject(ProductApi);

  readonly categories = this.#productApi.categories;

  readonly filters = this.#productApi.filters;

  readonly updateFilters = (filters: Partial<ProductFilters>) =>
    this.#productApi.updateFilters(filters);

  readonly resetFilters = () => this.#productApi.resetFilters();

  readonly updateSortOrder = (value: string): void => {
    if (value === 'asc' || value === 'desc') {
      this.updateFilters({ order: value });
    }
  };

  readonly updateSortBy = (value: string): void => {
    if (value === 'title' || value === 'price' || value === 'rating' || value === 'stock') {
      this.updateFilters({ sortBy: value });
    }
  };
}
