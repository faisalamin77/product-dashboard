import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ProductCategory } from '../models/product-category';
import { ProductResponse } from '../models/product-response';
import { ProductApi } from './product-api';

describe('ProductApi', () => {
  let service: ProductApi;
  let httpTesting: HttpTestingController;

  const baseUrl = 'https://dummyjson.com/products';

  const response: ProductResponse = {
    products: [],
    total: 0,
    skip: 0,
    limit: 10,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
      vi.useRealTimers();
    }
  });

  // Test helpers

  function initialiseService(useFakeTimers = false): void {
    if (useFakeTimers) {
      vi.useFakeTimers({
        toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'],
      });
    }

    service = TestBed.inject(ProductApi);
  }

  async function waitForResources(): Promise<void> {
    await TestBed.inject(ApplicationRef).whenStable();
  }

  function expectCategoriesRequest(): void {
    const request = httpTesting.expectOne(`${baseUrl}/categories`);

    expect(request.request.method).toBe('GET');

    request.flush([]);
  }

  function flushInitialRequests(): void {
    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === baseUrl && req.method === 'GET');

    request.flush(response);

    expectCategoriesRequest();

    TestBed.tick();
  }

  async function advanceSearchDebounce(milliseconds = 300): Promise<void> {
    TestBed.tick();

    await vi.advanceTimersByTimeAsync(milliseconds);

    TestBed.tick();
  }

  // Service creation

  it('should be created', () => {
    initialiseService();

    expect(service).toBeTruthy();

    flushInitialRequests();
  });

  // Default product loading

  it('loads the first page with default sorting and exposes the response', async () => {
    initialiseService();

    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === baseUrl && req.method === 'GET');

    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('0');
    expect(request.request.params.has('q')).toBe(false);

    expectCategoriesRequest();

    request.flush(response);

    await waitForResources();

    expect(service.products()).toEqual(response);
  });

  // Debounced search

  it('debounces search requests by 300ms', async () => {
    initialiseService(true);

    flushInitialRequests();

    service.updateFilters({
      searchQuery: 'phone',
    });

    await advanceSearchDebounce(299);

    httpTesting.expectNone((req) => req.url === `${baseUrl}/search`);

    await advanceSearchDebounce(1);

    const request = httpTesting.expectOne((req) => req.url === `${baseUrl}/search`);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('q')).toBe('phone');

    request.flush(response);

    TestBed.tick();
  });

  it('only searches for the latest query when typing rapidly', async () => {
    initialiseService(true);

    flushInitialRequests();

    service.updateFilters({
      searchQuery: 'p',
    });

    await advanceSearchDebounce(100);

    service.updateFilters({
      searchQuery: 'ph',
    });

    await advanceSearchDebounce(100);

    service.updateFilters({
      searchQuery: 'phone',
    });

    await advanceSearchDebounce(299);

    httpTesting.expectNone((req) => req.url === `${baseUrl}/search`);

    await advanceSearchDebounce(1);

    const request = httpTesting.expectOne((req) => req.url === `${baseUrl}/search`);

    expect(request.request.params.get('q')).toBe('phone');

    request.flush(response);

    TestBed.tick();
  });

  // Category filtering

  it('loads a selected category when no search query is set', async () => {
    initialiseService();

    service.updateFilters({
      category: 'beauty',
    });

    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === `${baseUrl}/category/beauty`);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');

    expectCategoriesRequest();

    request.flush(response);

    await waitForResources();
  });

  // Sorting

  it('applies updated sorting and order filters', async () => {
    initialiseService();

    service.updateFilters({
      sortBy: 'price',
      order: 'desc',
    });

    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === baseUrl && req.method === 'GET');

    expect(request.request.params.get('sortBy')).toBe('price');
    expect(request.request.params.get('order')).toBe('desc');

    expectCategoriesRequest();

    request.flush(response);

    await waitForResources();
  });

  // Pagination

  it('uses the selected page to calculate the product offset', async () => {
    initialiseService();

    service.changePage(3);

    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === baseUrl && req.method === 'GET');

    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('20');

    expectCategoriesRequest();

    request.flush({
      ...response,
      total: 30,
      skip: 20,
    });

    await waitForResources();
  });

  // Reset filters

  it('resets filters and pagination to their defaults', async () => {
    initialiseService();

    service.updateFilters({
      searchQuery: 'phone',
      category: 'beauty',
      sortBy: 'price',
      order: 'desc',
    });

    service.changePage(4);

    service.resetFilters();

    expect(service.filters()).toEqual({
      searchQuery: '',
      category: '',
      sortBy: 'title',
      order: 'asc',
    });

    expect(service.page()).toBe(1);

    TestBed.tick();

    const request = httpTesting.expectOne((req) => req.url === baseUrl && req.method === 'GET');

    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');
    expect(request.request.params.get('skip')).toBe('0');
    expect(request.request.params.has('q')).toBe(false);

    expectCategoriesRequest();

    request.flush(response);

    await waitForResources();
  });

  // Product categories

  it('loads and exposes product categories', async () => {
    initialiseService();

    TestBed.tick();

    const categoryRequest = httpTesting.expectOne(`${baseUrl}/categories`);

    const categories: ProductCategory[] = [
      {
        slug: 'beauty',
        name: 'Beauty',
        url: `${baseUrl}/category/beauty`,
      },
    ];

    httpTesting.expectOne((req) => req.url === baseUrl).flush(response);

    categoryRequest.flush(categories);

    await waitForResources();

    expect(service.categories()).toEqual(categories);
  });
});
