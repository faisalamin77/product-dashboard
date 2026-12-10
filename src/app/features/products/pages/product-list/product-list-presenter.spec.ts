import { TestBed } from '@angular/core/testing';
import { ProductListPresenter } from './product-list-presenter';

describe('ProductListPresenter', () => {
  let service: ProductListPresenter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductListPresenter],
    });
    service = TestBed.inject(ProductListPresenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
