import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductListPresenter } from '../../presenters/product-list-presenter';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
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
