import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { ProductResponse } from '../models/product-response';
import { ProductCategory } from '../models/product-category';
import { DEFAULT_PRODUCT_FILTERS, ProductFilters } from '../models/product-filters';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, Observable } from 'rxjs';
import { Product } from '../models/product';
import { ProductFormModel } from '../models/product-form.model';

@Service()
export class ProductApi {
  readonly #baseUrl = 'https://dummyjson.com/products';

  readonly page = signal(1);
  readonly pageSize = signal(10);

  readonly #filters = signal<ProductFilters>(DEFAULT_PRODUCT_FILTERS);
  readonly filters = this.#filters.asReadonly();
  readonly #category = computed(() => this.filters().category);
  readonly #sortBy = computed(() => this.filters().sortBy);
  readonly #order = computed(() => this.filters().order);
  readonly #searchQuery = computed(() => this.filters().searchQuery.trim());
  readonly #debouncedSearchQuery = toSignal(
    toObservable(this.#searchQuery).pipe(debounceTime(300), distinctUntilChanged()),
    { initialValue: '' },
  );

  readonly #httpClient = inject(HttpClient);

  readonly productsResource = httpResource<ProductResponse>(() => {
    const category = this.#category();
    const sortBy = this.#sortBy();
    const order = this.#order();
    const searchQuery = this.#debouncedSearchQuery();

    let url = this.#baseUrl;
    if (searchQuery) {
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

  createProduct(product: ProductFormModel): Observable<Product> {
    return this.#httpClient.post<Product>(`${this.#baseUrl}/add`, product);
  }

  updateProduct(id: number, product: Partial<ProductFormModel>): Observable<Product> {
    return this.#httpClient.patch<Product>(`${this.#baseUrl}/${id}`, product);
  }
}
