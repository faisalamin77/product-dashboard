import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductListPresenter } from './product-list-presenter';
import { ProductFilters } from '../../ui/product-filters/product-filters';
import { ProductCard } from '../../ui/product-card/product-card';
import { RefreshButton } from '../../../../shared/ui/refresh-button/refresh-button';
import { Pagination } from '../../../../shared/ui/pagination/pagination';
import { ProductSummary } from '../../components/product-summary/product-summary';

@Component({
  selector: 'app-product-list',
  imports: [ProductFilters, ProductCard, RefreshButton, Pagination, ProductSummary],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  providers: [ProductListPresenter],
})
export class ProductList {
  readonly presenter = inject(ProductListPresenter);
}
