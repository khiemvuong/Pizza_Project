import mongoose, { Schema, Document } from 'mongoose'

export interface ICustomer extends Document {
  customer_id: string
  account_id: mongoose.Types.ObjectId
  loyalty_points: number
  createdAt: Date
  updatedAt: Date
}

const CustomerSchema = new Schema<ICustomer>(
  {
    customer_id: { type: String, required: true, unique: true },
    account_id: { type: Schema.Types.ObjectId, ref: 'Account', required: true },
    loyalty_points: { type: Number, default: 0 }
  },
  { timestamps: true }
)

const Customer = mongoose.model<ICustomer>('Customer', CustomerSchema)
export default Customer
