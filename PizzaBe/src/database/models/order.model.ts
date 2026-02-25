import mongoose, { Schema, Document } from 'mongoose'

export interface IOrderItem {
  product_id: mongoose.Types.ObjectId
  product_name: string
  price: number
  quantity: number
}

export interface IOrder extends Document {
  order_date: Date
  bonus_point: number
  paid: number
  delivery_type: string
  payment_code?: number
  ship_code?: number
  customer_id: mongoose.Types.ObjectId
  status: string
  address?: string
  orderTotal: number
  discountAmount: number
  discountLytP: number
  finalPrice: number
  voucher_id?: mongoose.Types.ObjectId
  loyalty_program_id?: mongoose.Types.ObjectId
  items: IOrderItem[]
  createdAt: Date
  updatedAt: Date
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    product_name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { _id: false }
)

const OrderSchema = new Schema<IOrder>(
  {
    order_date: { type: Date, default: Date.now },
    bonus_point: { type: Number, default: 0, min: 0 },
    paid: { type: Number, default: 0, min: 0 },
    delivery_type: { type: String, enum: ['Delivery', 'Pickup'], required: true },
    payment_code: { type: Number, default: null },
    ship_code: { type: Number, default: null },
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Processing', 'Shipping', 'Delivered', 'Cancelled', 'Paid']
    },
    address: { type: String, default: null },
    orderTotal: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    discountLytP: { type: Number, default: 0 },
    finalPrice: { type: Number, default: 0 },
    voucher_id: { type: Schema.Types.ObjectId, ref: 'Voucher', default: null },
    loyalty_program_id: { type: Schema.Types.ObjectId, ref: 'LoyaltyProgram', default: null },
    items: [OrderItemSchema]
  },
  { timestamps: true }
)

const Order = mongoose.model<IOrder>('Order', OrderSchema)
export default Order
