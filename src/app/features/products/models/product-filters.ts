export type ProductSortBy = 'title' | 'price' | 'rating' | 'stock';

export type SortOrder = 'asc' | 'desc';

export interface ProductFilters {
  searchQuery: string;
  category: string;
  sortBy: ProductSortBy;
  order: SortOrder;
}

export const DEFAULT_PRODUCT_FILTERS: ProductFilters = {
  searchQuery: '',
  category: '',
  sortBy: 'title',
  order: 'asc'
};
