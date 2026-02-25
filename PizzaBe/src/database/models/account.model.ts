import mongoose, { Schema, Document } from 'mongoose'

export interface IAccount extends Document {
  username: string
  password: string
  email: string
  avatar?: string
  role: string
  createdAt: Date
  updatedAt: Date
}

const AccountSchema = new Schema<IAccount>(
  {
    username: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    avatar: { type: String, default: null },
    role: { type: String, required: true, default: 'Customer' }
  },
  { timestamps: true }
)

const Account = mongoose.model<IAccount>('Account', AccountSchema)
export default Account
