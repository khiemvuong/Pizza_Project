import mongoose, { Schema, Document } from 'mongoose'

export interface IRefreshToken extends Document {
  token: string
  account_id: mongoose.Types.ObjectId
  expiresAt: Date
  createdAt: Date
}

const RefreshTokenSchema = new Schema<IRefreshToken>({
  token: { type: String, required: true, unique: true },
  account_id: { type: Schema.Types.ObjectId, ref: 'Account', required: true },
  expiresAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
})

// Auto-delete expired tokens
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

const RefreshToken = mongoose.model<IRefreshToken>('RefreshToken', RefreshTokenSchema)
export default RefreshToken
