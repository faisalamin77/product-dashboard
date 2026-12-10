import { TestBed } from '@angular/core/testing';
import { ProductEditPresenter } from './product-edit-presenter';

describe('ProductEditPresenter', () => {
  let service: ProductEditPresenter;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductEditPresenter],
    });
    service = TestBed.inject(ProductEditPresenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
