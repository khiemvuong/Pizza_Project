import mongoose, { Schema, Document } from 'mongoose'

export interface IVoucher extends Document {
  code: string
  description?: string
  discount_type: string
  discount_value: number
  min_order_value: number
  max_discount: number
  start_date: Date
  end_date: Date
  usage_limit: number
  used_count: number
  is_active: boolean
  createdAt: Date
  updatedAt: Date
}

const VoucherSchema = new Schema<IVoucher>(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    description: { type: String, default: null },
    discount_type: { type: String, required: true, enum: ['Percentage', 'FixedAmount'] },
    discount_value: { type: Number, required: true },
    min_order_value: { type: Number, default: 0 },
    max_discount: { type: Number, default: 0 },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    usage_limit: { type: Number, default: 0 },
    used_count: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }
  },
  { timestamps: true }
)

const Voucher = mongoose.model<IVoucher>('Voucher', VoucherSchema)
export default Voucher
