import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductListPresenter } from './product-list-presenter';
import { ProductFilters } from '../../ui/product-filters/product-filters';
import { ProductCard } from '../../ui/product-card/product-card';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, ProductFilters, ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  providers: [ProductListPresenter],
})
export class ProductList {
  readonly presenter = inject(ProductListPresenter);

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.presenter.search(query);
  }

  previousPage(): void {
    this.presenter.changePage(this.presenter.page() - 1);
  }

  nextPage(): void {
    this.presenter.changePage(this.presenter.page() + 1);
  }
}
