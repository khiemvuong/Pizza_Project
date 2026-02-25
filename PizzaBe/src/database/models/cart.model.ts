import mongoose, { Schema, Document } from 'mongoose'

export interface ICartItem {
  product_id: mongoose.Types.ObjectId
  quantity: number
  price: number
}

export interface ICart extends Document {
  customer_id: mongoose.Types.ObjectId
  subTotal: number
  discountAmount: number
  voucher_id?: mongoose.Types.ObjectId
  discountLytP: number
  finalPrice: number
  loyalty_program_id?: mongoose.Types.ObjectId
  items: ICartItem[]
  createdAt: Date
  updatedAt: Date
}

const CartItemSchema = new Schema<ICartItem>(
  {
    product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }
  },
  { _id: true }
)

const CartSchema = new Schema<ICart>(
  {
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    subTotal: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    voucher_id: { type: Schema.Types.ObjectId, ref: 'Voucher', default: null },
    discountLytP: { type: Number, default: 0 },
    finalPrice: { type: Number, default: 0 },
    loyalty_program_id: { type: Schema.Types.ObjectId, ref: 'LoyaltyProgram', default: null },
    items: [CartItemSchema]
  },
  { timestamps: true }
)

const Cart = mongoose.model<ICart>('Cart', CartSchema)
export default Cart
