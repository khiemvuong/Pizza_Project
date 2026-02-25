import mongoose, { Schema, Document } from 'mongoose'

export interface IMenu extends Document {
  menu_name: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

const MenuSchema = new Schema<IMenu>(
  {
    menu_name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: null }
  },
  { timestamps: true }
)

const Menu = mongoose.model<IMenu>('Menu', MenuSchema)
export default Menu
