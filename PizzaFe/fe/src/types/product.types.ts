// Product status matching BE
export type ProductStatus = 'Available' | 'Unavailable' | 'Draft';

export interface Product {
  _id: string;
  product_name: string;
  price: number;
  description?: string | null;
  image?: string | null;
  size?: string | null;
  menu_name?: string | null;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductBody {
  product_name: string;
  price: number;
  description?: string;
  image?: string;
  size?: string;
  menu_name?: string;
  status?: ProductStatus;
}

export type UpdateProductBody = Partial<CreateProductBody>;

export interface ProductResponse {
  data: Product;
  message: string;
}

export interface ProductListResponse {
  data: Product[];
  message: string;
}

// Menu type matching BE
export interface Menu {
  _id: string;
  menu_name: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MenuResponse {
  data: Menu;
  message: string;
}

export interface MenuListResponse {
  data: Menu[];
  message: string;
}

// Size options cho FE display
export interface Size {
  id: string;
  label: string;
  cm: string;
  multiplier: number;
}

export interface CartItem {
  productId: string;
  product_name: string;
  price: number;
  quantity: number;
  image?: string;
  sizeId: string;       // e.g. 'S', 'M', 'L'
  sizeLabel: string;    // e.g. '20cm'
}

export const DEFAULT_SIZES: Size[] = [
  { id: 'S', label: 'Small', cm: '20cm', multiplier: 1 },
  { id: 'M', label: 'Medium', cm: '25cm', multiplier: 1.3 },
  { id: 'L', label: 'Large', cm: '30cm', multiplier: 1.6 },
];
