import mongoose, { Schema, Document } from 'mongoose'

export interface ISupplier extends Document {
  phone?: string
  rating?: number
  supplier_name?: string
  supplier_address?: string
  email?: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

const SupplierSchema = new Schema<ISupplier>(
  {
    phone: { type: String, default: null },
    rating: { type: Number, default: null },
    supplier_name: { type: String, default: null },
    supplier_address: { type: String, default: null },
    email: { type: String, default: null },
    description: { type: String, default: null }
  },
  { timestamps: true }
)

const Supplier = mongoose.model<ISupplier>('Supplier', SupplierSchema)
export default Supplier
