import { Component, computed, inject, signal } from '@angular/core';
import { ProductListPresenter } from './product-list-presenter';
import { ProductFilters } from '../../ui/product-filters/product-filters';
import { ProductCard } from '../../ui/product-card/product-card';
import { RefreshButton } from '../../../../shared/ui/refresh-button/refresh-button';
import { Pagination } from '../../../../shared/ui/pagination/pagination';
import { ProductSummary } from '../../components/product-summary/product-summary';
import { ViewMode, ViewToggle } from '../../../../shared/ui/view-toggle/view-toggle';
import { Product } from '../../models/product';
import { ModalService } from '../../../../shared/ui/modal/modal-service';
import { ProductDetailModal } from '../../components/product-detail-modal/product-detail-modal';

@Component({
  selector: 'app-product-list',
  imports: [ProductFilters, ProductCard, RefreshButton, Pagination, ProductSummary, ViewToggle],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  providers: [ProductListPresenter],
})
export class ProductList {
  readonly presenter = inject(ProductListPresenter);

  protected readonly viewMode = signal<ViewMode>('grid');
  // protected readonly selectedProduct = signal<Product | null>(null);

  readonly #modalService = inject(ModalService);

  openProductDetailModal(product: Product): void {
    this.#modalService.open(ProductDetailModal, product, {
      size: 'md',
      closeOnEscape: true,
    });
  }
}
