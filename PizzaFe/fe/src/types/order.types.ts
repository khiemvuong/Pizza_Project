// Order status matching BE
export type OrderStatus = 'Pending' | 'Processing' | 'Shipping' | 'Delivered' | 'Cancelled' | 'Paid';

// Delivery type matching BE
export type DeliveryType = 'Delivery' | 'Takeaway' | 'DineIn';

export interface OrderItem {
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  order_date: string;
  bonus_point: number;
  paid: number;
  delivery_type: DeliveryType;
  payment_code?: string;
  ship_code?: string;
  customer_id: string;
  status: OrderStatus;
  address?: string;
  orderTotal: number;
  discountAmount: number;
  discountLytP: number;
  finalPrice: number;
  voucher_id?: string;
  loyalty_program_id?: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderBody {
  customer_id: string;
  delivery_type: DeliveryType;
  address?: string;
  items: OrderItem[];
  voucher_id?: string;
  loyalty_program_id?: string;
  orderTotal?: number;
  discountAmount?: number;
  discountLytP?: number;
  finalPrice?: number;
  paid?: number;
}

export interface UpdateOrderStatusBody {
  status: OrderStatus;
}

export interface OrderResponse {
  data: Order;
  message: string;
}

export interface OrderListResponse {
  data: Order[];
  message: string;
}
