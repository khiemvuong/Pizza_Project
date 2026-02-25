import mongoose, { Schema, Document } from 'mongoose'

export interface ILoyaltyProgram extends Document {
  name: string
  description?: string
  points_required: number
  discount_type: string
  discount_value: number
  is_active: boolean
  createdAt: Date
  updatedAt: Date
}

const LoyaltyProgramSchema = new Schema<ILoyaltyProgram>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    points_required: { type: Number, required: true },
    discount_type: { type: String, required: true, enum: ['Percentage', 'FixedAmount'] },
    discount_value: { type: Number, required: true },
    is_active: { type: Boolean, default: true }
  },
  { timestamps: true }
)

const LoyaltyProgram = mongoose.model<ILoyaltyProgram>('LoyaltyProgram', LoyaltyProgramSchema)
export default LoyaltyProgram
