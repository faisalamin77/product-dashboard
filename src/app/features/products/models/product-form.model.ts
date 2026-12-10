export interface ProductFormModel {
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
}

export const DEFAULT_PRODUCT_FORM: ProductFormModel = {
  title: '',
  description: '',
  category: '',
  price: 0,
  stock: 0,
  discountPercentage: 0,
  rating: 0,
  thumbnail: '',
};
