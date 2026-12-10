import { computed, Service, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ProductResponse } from '../models/product-response';
import { ProductCategory } from '../models/product-category';
import { DEFAULT_PRODUCT_FILTERS, ProductFilters } from '../models/product-filters';

@Service()
export class ProductApi {
  readonly #baseUrl = 'https://dummyjson.com/products';
  readonly #filters = signal<ProductFilters>(DEFAULT_PRODUCT_FILTERS);

  readonly page = signal(1);
  readonly pageSize = signal(10);
  readonly filters = this.#filters.asReadonly();

  readonly productsResource = httpResource<ProductResponse>(() => {
    const { searchQuery, category, sortBy, order } = this.filters();

    let url = this.#baseUrl;
    if (searchQuery.trim()) {
      url = `${this.#baseUrl}/search`;
    } else if (category) {
      url = `${this.#baseUrl}/category/${category}`;
    }

    return {
      url,
      params: {
        ...(searchQuery.trim() ? { q: searchQuery.trim() } : {}),
        sortBy,
        order,
        limit: this.pageSize().toString(),
        skip: ((this.page() - 1) * this.pageSize()).toString(),
      },
    };
  });

  readonly categoriesResource = httpResource<ProductCategory[]>(
    () => `${this.#baseUrl}/categories`,
    { defaultValue: [] },
  );

  readonly products = computed(() => {
    if (this.productsResource.hasValue()) {
      return this.productsResource.value();
    }
    return null;
  });

  readonly categories = computed(() => {
    if (this.categoriesResource.hasValue()) {
      return this.categoriesResource.value();
    }
    return null;
  });

  changePage(page: number) {
    this.page.set(page);
  }

  updateFilters(filters: Partial<ProductFilters>): void {
    this.#filters.update((current) => ({
      ...current,
      ...filters,
    }));

    this.page.set(1);
  }

  resetFilters(): void {
    this.#filters.set({ ...DEFAULT_PRODUCT_FILTERS });
    this.page.set(1);
  }
}
