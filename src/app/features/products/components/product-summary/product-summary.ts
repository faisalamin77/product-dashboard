import { Component, inject } from '@angular/core';
import { ProductSummaryPresenter } from './product-summary-presenter';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { SummaryCard } from '../../../../shared/ui/summary-card/summary-card';

@Component({
  imports: [SummaryCard, CurrencyPipe, DecimalPipe],
  selector: 'app-product-summary',
  styleUrl: './product-summary.scss',
  templateUrl: './product-summary.html',
  providers: [ProductSummaryPresenter],
})
export class ProductSummary {
  readonly presenter = inject(ProductSummaryPresenter);
}
