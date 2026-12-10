import { Component, computed, input, output } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Product } from '../../models/product';
import { ViewMode } from '../../../../shared/ui/view-toggle/view-toggle';

@Component({
  imports: [CurrencyPipe, TitleCasePipe],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
  host: {
    class: 'block h-full',
  },
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly viewMode = input<ViewMode>('grid');
  readonly selected = output<Product>();
  readonly edit = output<Product>();

  protected readonly isGrid = computed(() => this.viewMode() === 'grid');
  protected readonly isList = computed(() => this.viewMode() === 'list');
}
