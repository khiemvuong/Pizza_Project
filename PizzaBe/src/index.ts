import Fastify from 'fastify'
import fastifyAuth from '@fastify/auth'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import cookie from '@fastify/cookie'
import envConfig, { API_URL } from '@/config'
import { errorHandlerPlugin } from '@/plugins/errorHandler.plugins'
import validatorCompilerPlugin from '@/plugins/validatorCompiler.plugins'
import authRoutes from '@/routes/auth.route'
import accountRoutes from '@/routes/account.route'
import mediaRoutes from '@/routes/media.route'
import staticRoutes from '@/routes/static.route'
import productRoutes from '@/routes/product.route'
import menuRoutes from '@/routes/menu.route'
import orderRoutes from '@/routes/order.route'
import cartRoutes from '@/routes/cart.route'
import customerRoutes from '@/routes/customer.route'
import ingredientRoutes from '@/routes/ingredient.route'
import supplierRoutes from '@/routes/supplier.route'
import voucherRoutes from '@/routes/voucher.route'
import loyaltyProgramRoutes from '@/routes/loyaltyProgram.route'
import { initAdminAccount } from '@/controllers/account.controller'
import connectDB from '@/database/index'
import { createFolder } from '@/utils/helpers'

const fastify = Fastify({
  logger: false
})

// Plugins
fastify.register(cors, {
  origin: true,
  credentials: true
})
fastify.register(helmet, {
  crossOriginResourcePolicy: {
    policy: 'cross-origin'
  }
})
fastify.register(cookie)
fastify.register(fastifyAuth)
fastify.register(validatorCompilerPlugin)
fastify.register(errorHandlerPlugin)

// Routes
fastify.register(authRoutes, { prefix: '/auth' })
fastify.register(accountRoutes, { prefix: '/accounts' })
fastify.register(productRoutes, { prefix: '/products' })
fastify.register(menuRoutes, { prefix: '/menus' })
fastify.register(orderRoutes, { prefix: '/orders' })
fastify.register(cartRoutes, { prefix: '/cart' })
fastify.register(customerRoutes, { prefix: '/customers' })
fastify.register(ingredientRoutes, { prefix: '/ingredients' })
fastify.register(supplierRoutes, { prefix: '/suppliers' })
fastify.register(voucherRoutes, { prefix: '/vouchers' })
fastify.register(loyaltyProgramRoutes, { prefix: '/loyalty-programs' })
fastify.register(mediaRoutes, { prefix: '/media' })
fastify.register(staticRoutes, { prefix: '/static' })

// Test route
fastify.get('/test', async () => {
  return { message: 'Server is running!' }
})

const start = async () => {
  try {
    // Connect to MongoDB
    await connectDB()
    // Create upload folder
    createFolder(envConfig.UPLOAD_FOLDER)
    // Initialize admin account
    await initAdminAccount()
    // Start server
    await fastify.listen({
      port: envConfig.PORT,
      host: '0.0.0.0'
    })
    console.log(`Server đang chạy: ${API_URL}`)
  } catch (err) {
    console.error('Server startup error:', err)
    process.exit(1)
  }
}

start()
