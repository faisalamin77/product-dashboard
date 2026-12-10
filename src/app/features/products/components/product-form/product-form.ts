import { Component, input, linkedSignal, output } from '@angular/core';

import {
  form,
  FormField,
  FormRoot,
  required,
  min,
  max,
  minLength,
  maxLength,
  pattern,
} from '@angular/forms/signals';

import { ProductFormModel, DEFAULT_PRODUCT_FORM } from '../../models/product-form.model';

import { ProductCategory } from '../../models/product-category';

@Component({
  selector: 'app-product-form',
  imports: [FormField, FormRoot],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {
  readonly initialValue = input<ProductFormModel>(DEFAULT_PRODUCT_FORM);

  readonly categories = input.required<ProductCategory[]>();
  readonly isSaving = input(false);
  readonly submitLabel = input('Save product');

  readonly saved = output<ProductFormModel>();
  readonly cancelled = output<void>();

  protected readonly formModel = linkedSignal(() => ({ ...this.initialValue() }));

  protected readonly productForm = form(
    this.formModel,
    (schema) => {
      required(schema.title, {
        message: 'Product title is required',
      });

      minLength(schema.title, 3, {
        message: 'Title must contain at least 3 characters',
      });

      maxLength(schema.title, 100, {
        message: 'Title cannot exceed 100 characters',
      });

      required(schema.description, {
        message: 'Description is required',
      });

      minLength(schema.description, 10, {
        message: 'Description must contain at least 10 characters',
      });

      required(schema.category, {
        message: 'Please select a category',
      });

      required(schema.price, {
        message: 'Price is required',
      });

      min(schema.price, 0.01, {
        message: 'Price must be greater than zero',
      });

      required(schema.stock, {
        message: 'Stock is required',
      });

      min(schema.stock, 0, {
        message: 'Stock cannot be negative',
      });

      min(schema.discountPercentage, 0, {
        message: 'Discount cannot be negative',
      });

      max(schema.discountPercentage, 100, {
        message: 'Discount cannot exceed 100%',
      });

      min(schema.rating, 0, {
        message: 'Rating cannot be negative',
      });

      max(schema.rating, 5, {
        message: 'Rating cannot exceed 5',
      });

      pattern(schema.thumbnail, /^https?:\/\/\S+$/i, {
        message: 'Please enter a valid HTTP or HTTPS image URL',
      });
    },
    {
      submission: {
        action: async (field) => {
          if (this.isSaving()) return;

          this.saved.emit({ ...field().value() });
        },
      },
    },
  );
}
