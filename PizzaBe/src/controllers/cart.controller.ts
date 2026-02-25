import Cart from '@/database/models/cart.model'
import Product from '@/database/models/product.model'
import { StatusError } from '@/utils/errors'

export const getCart = async (customerId: string) => {
  let cart = await Cart.findOne({ customer_id: customerId }).populate('items.product_id')
  if (!cart) {
    cart = await Cart.create({ customer_id: customerId, items: [] })
  }
  return cart
}

export const addToCart = async (customerId: string, productId: string, quantity: number) => {
  const product = await Product.findById(productId)
  if (!product) throw new StatusError({ message: 'Sản phẩm không tồn tại', status: 404 })

  let cart = await Cart.findOne({ customer_id: customerId })
  if (!cart) {
    cart = await Cart.create({ customer_id: customerId, items: [] })
  }

  const existingItem = cart.items.find((item) => item.product_id.toString() === productId)
  if (existingItem) {
    existingItem.quantity += quantity
    existingItem.price = product.price
  } else {
    cart.items.push({ product_id: product._id, quantity, price: product.price })
  }

  cart.subTotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cart.finalPrice = cart.subTotal - cart.discountAmount - cart.discountLytP
  await cart.save()
  return cart
}

export const updateCartItem = async (customerId: string, itemId: string, quantity: number) => {
  const cart = await Cart.findOne({ customer_id: customerId })
  if (!cart) throw new StatusError({ message: 'Giỏ hàng không tồn tại', status: 404 })

  const item = cart.items.find((i) => (i as any)._id.toString() === itemId)
  if (!item) throw new StatusError({ message: 'Sản phẩm không có trong giỏ hàng', status: 404 })

  item.quantity = quantity
  cart.subTotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  cart.finalPrice = cart.subTotal - cart.discountAmount - cart.discountLytP
  await cart.save()
  return cart
}

export const removeCartItem = async (customerId: string, itemId: string) => {
  const cart = await Cart.findOne({ customer_id: customerId })
  if (!cart) throw new StatusError({ message: 'Giỏ hàng không tồn tại', status: 404 })

  cart.items = cart.items.filter((i) => (i as any)._id.toString() !== itemId) as any
  cart.subTotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  cart.finalPrice = cart.subTotal - cart.discountAmount - cart.discountLytP
  await cart.save()
  return cart
}

export const clearCart = async (customerId: string) => {
  const cart = await Cart.findOneAndUpdate(
    { customer_id: customerId },
    { items: [], subTotal: 0, discountAmount: 0, discountLytP: 0, finalPrice: 0, voucher_id: null, loyalty_program_id: null },
    { new: true }
  )
  return cart
}
