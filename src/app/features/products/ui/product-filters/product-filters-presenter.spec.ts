import { TestBed } from '@angular/core/testing';
import { ProductFiltersPresenter } from './product-filters-presenter';

describe('ProductFiltersPresenter', () => {
  let service: ProductFiltersPresenter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductFiltersPresenter],
    });
    service = TestBed.inject(ProductFiltersPresenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
