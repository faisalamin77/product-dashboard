import { TestBed } from '@angular/core/testing';
import { ProductSummaryPresenter } from './product-summary-presenter';

describe('ProductSummaryPresenter', () => {
  let service: ProductSummaryPresenter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductSummaryPresenter],
    });
    service = TestBed.inject(ProductSummaryPresenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
