// Standard BE response format
export interface ApiResponse<T> {
  data: T;
  message: string;
}

export interface ApiErrorResponse {
  message: string;
  statusCode: number;
  errors?: Array<{
    code: string;
    expected?: string;
    received?: string;
    path: string[];
    message: string;
    field: string;
  }>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

export interface DashboardStat {
  title: string;
  value: string;
  trend: string;
  icon: React.ComponentType<{ className?: string }>;
}

// Voucher types matching BE
export type DiscountType = 'Percentage' | 'FixedAmount';

export interface Voucher {
  _id: string;
  code: string;
  description?: string;
  discount_type: DiscountType;
  discount_value: number;
  min_order_value?: number;
  max_discount?: number;
  start_date: string;
  end_date: string;
  usage_limit?: number;
  used_count?: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Cart types matching BE
export interface CartItemBE {
  product_id: string;
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  customer_id: string;
  subTotal: number;
  discountAmount: number;
  voucher_id?: string;
  discountLytP: number;
  finalPrice: number;
  loyalty_program_id?: string;
  items: CartItemBE[];
  createdAt: string;
  updatedAt: string;
}

// Loyalty Program types matching BE
export interface LoyaltyProgram {
  _id: string;
  name: string;
  description?: string;
  points_required: number;
  discount_type: DiscountType;
  discount_value: number;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}
