import { Component, input } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Product } from '../../models/product';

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
}
