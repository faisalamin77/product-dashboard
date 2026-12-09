import { computed, Service, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ProductResponse } from '../models/product-response';

@Service()
export class ProductApi {
  readonly #baseUrl = 'https://dummyjson.com/products';

  readonly searchQuery = signal('');
  readonly page = signal(1);
  readonly pageSize = signal(10);

  readonly productsResource = httpResource<ProductResponse>(() => {
    const query = this.searchQuery().trim();
    return {
      url: query
        ? `${this.#baseUrl}/search`
        : this.#baseUrl,
      params: {
        q: query,
        limit: this.pageSize().toString(),
        skip: ((this.page() - 1) * this.pageSize()).toString()
      }
    }
  });

  readonly products = computed(() => {
    if (this.productsResource.hasValue()) {
      return this.productsResource.value();
    }
    return null;
  });

  search(query: string) {
    this.page.set(1);
    this.searchQuery.set(query);
  }

  changePage(page: number) {
    this.page.set(page);
  }
}
