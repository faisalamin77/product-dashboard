import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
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
    service = TestBed.inject(ProductApi);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  async function waitForResources(): Promise<void> {
    await TestBed.inject(ApplicationRef).whenStable();
  }

  function expectCategoriesRequest(): void {
    const request = httpTesting.expectOne(`${baseUrl}/categories`);
    expect(request.request.method).toBe('GET');
    request.flush([]);
  }

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads the first page with default sorting and exposes the response', async () => {
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === baseUrl && req.method === 'GET',
    );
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

  it('searches by the trimmed query and resets pagination', async () => {
    service.changePage(3);
    service.updateFilters({ searchQuery: '  phone  ' });
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === `${baseUrl}/search`,
    );
    expect(request.request.params.get('q')).toBe('phone');
    expect(request.request.params.get('skip')).toBe('0');
    expect(service.page()).toBe(1);

    expectCategoriesRequest();
    request.flush(response);
    await waitForResources();
  });

  it('loads a selected category when no search query is set', async () => {
    service.updateFilters({ category: 'beauty' });
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === `${baseUrl}/category/beauty`,
    );
    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');

    expectCategoriesRequest();
    request.flush(response);
    await waitForResources();
  });

  it('applies updated sorting and order filters', async () => {
    service.updateFilters({ sortBy: 'price', order: 'desc' });
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === baseUrl && req.method === 'GET',
    );
    expect(request.request.params.get('sortBy')).toBe('price');
    expect(request.request.params.get('order')).toBe('desc');

    expectCategoriesRequest();
    request.flush(response);
    await waitForResources();
  });

  it('uses the selected page to calculate the product offset', async () => {
    service.changePage(3);
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === baseUrl && req.method === 'GET',
    );
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('20');

    expectCategoriesRequest();
    request.flush({ ...response, total: 30, skip: 20 });
    await waitForResources();
  });

  it('resets filters and pagination to their defaults', async () => {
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
    const request = httpTesting.expectOne(
      (req) => req.url === baseUrl && req.method === 'GET',
    );
    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');
    expect(request.request.params.get('skip')).toBe('0');

    expectCategoriesRequest();
    request.flush(response);
    await waitForResources();
  });

  it('loads and exposes product categories', async () => {
    TestBed.tick();
    const categoryRequest = httpTesting.expectOne(`${baseUrl}/categories`);
    const categories: ProductCategory[] = [
      { slug: 'beauty', name: 'Beauty', url: `${baseUrl}/category/beauty` },
    ];

    httpTesting.expectOne((req) => req.url === baseUrl).flush(response);
    categoryRequest.flush(categories);
    await waitForResources();

    expect(service.categories()).toEqual(categories);
  });
});
