import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductApi } from './product-api';

describe('ProductApi', () => {
  let service: ProductApi;
  let httpTesting: HttpTestingController;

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

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads the first page of products and exposes the response', async () => {
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === 'https://dummyjson.com/products'
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('q')).toBe('');
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('0');

    const response = { products: [], total: 0, skip: 0, limit: 10 };
    request.flush(response);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.products()).toEqual(response);
  });

  it('searches products and resets pagination to the first page', () => {
    service.changePage(3);
    service.search('  phone  ');
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === 'https://dummyjson.com/products/search'
    );
    expect(request.request.params.get('q')).toBe('phone');
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('0');
    expect(service.page()).toBe(1);

    request.flush({ products: [], total: 0, skip: 0, limit: 10 });
    TestBed.tick();
  });

  it('uses the selected page and page size to calculate the offset', () => {
    service.changePage(3);
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === 'https://dummyjson.com/products'
    );
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('20');

    request.flush({ products: [], total: 30, skip: 20, limit: 10 });
    TestBed.tick();
  });
});
