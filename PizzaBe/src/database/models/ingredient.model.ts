import mongoose, { Schema, Document } from 'mongoose'

export interface IIngredient extends Document {
  name?: string
  quantity?: number
  expiration_date?: Date
  createdAt: Date
  updatedAt: Date
}

const IngredientSchema = new Schema<IIngredient>(
  {
    name: { type: String, default: null },
    quantity: { type: Number, default: null },
    expiration_date: { type: Date, default: null }
  },
  { timestamps: true }
)

const Ingredient = mongoose.model<IIngredient>('Ingredient', IngredientSchema)
export default Ingredient
