import mongoose, { Schema, Document } from 'mongoose'

export interface IProduct extends Document {
  product_name: string
  image?: string
  description?: string
  size?: string
  price: number
  menu_name?: string
  status: string
  createdAt: Date
  updatedAt: Date
}

const ProductSchema = new Schema<IProduct>(
  {
    product_name: { type: String, required: true, trim: true },
    image: { type: String, default: null },
    description: { type: String, default: null },
    size: { type: String, default: null },
    price: { type: Number, required: true },
    menu_name: { type: String, ref: 'Menu', default: null },
    status: { type: String, default: 'Available', enum: ['Available', 'Unavailable', 'Hidden'] }
  },
  { timestamps: true }
)

const Product = mongoose.model<IProduct>('Product', ProductSchema)
export default Product
