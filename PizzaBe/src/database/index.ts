import envConfig from '@/config'
import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    await mongoose.connect(envConfig.MONGODB_URI)
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

export default connectDB
