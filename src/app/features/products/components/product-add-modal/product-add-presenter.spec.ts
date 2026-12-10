import { TestBed } from '@angular/core/testing';
import { ProductAddPresenter } from './product-add-presenter';

describe('ProductAddPresenter', () => {
  let service: ProductAddPresenter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductAddPresenter],
    });
    service = TestBed.inject(ProductAddPresenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
