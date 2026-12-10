import { Component, inject } from '@angular/core';
import { ProductFiltersPresenter } from './product-filters-presenter';
import { ProductSortBy, SortOrder } from '../../models/product-filters';

@Component({
  selector: 'app-product-filters',
  templateUrl: './product-filters.html',
  providers: [ProductFiltersPresenter],
})
export class ProductFilters {
  readonly presenter = inject(ProductFiltersPresenter);
}
