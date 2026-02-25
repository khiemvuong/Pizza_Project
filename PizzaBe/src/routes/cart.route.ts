import { addToCart, clearCart, getCart, removeCartItem, updateCartItem } from '@/controllers/cart.controller'
import { requireLoginedHook } from '@/hooks/auth.hooks'
import { AddToCartBody, AddToCartBodyType, CartItemParams, CartItemParamsType, CartRes, CartResType, UpdateCartItemBody, UpdateCartItemBodyType } from '@/schemaValidations/cart.schema'
import { MessageRes, MessageResType } from '@/schemaValidations/common.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function cartRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook]))

  fastify.get<{ Reply: CartResType }>('/', { schema: { response: { 200: CartRes } } }, async (request, reply) => {
    const cart = await getCart(request.decodedAccessToken?.userId as string)
    reply.send({ data: cart, message: 'Lấy giỏ hàng thành công!' })
  })
  fastify.post<{ Body: AddToCartBodyType; Reply: CartResType }>('/items', {
    schema: { body: AddToCartBody, response: { 200: CartRes } }
  }, async (request, reply) => {
    const cart = await addToCart(request.decodedAccessToken?.userId as string, request.body.product_id, request.body.quantity)
    reply.send({ data: cart, message: 'Thêm vào giỏ hàng thành công!' })
  })
  fastify.put<{ Params: CartItemParamsType; Body: UpdateCartItemBodyType; Reply: CartResType }>('/items/:itemId', {
    schema: { params: CartItemParams, body: UpdateCartItemBody, response: { 200: CartRes } }
  }, async (request, reply) => {
    const cart = await updateCartItem(request.decodedAccessToken?.userId as string, request.params.itemId, request.body.quantity)
    reply.send({ data: cart, message: 'Cập nhật giỏ hàng thành công!' })
  })
  fastify.delete<{ Params: CartItemParamsType; Reply: CartResType }>('/items/:itemId', {
    schema: { params: CartItemParams, response: { 200: CartRes } }
  }, async (request, reply) => {
    const cart = await removeCartItem(request.decodedAccessToken?.userId as string, request.params.itemId)
    reply.send({ data: cart, message: 'Xóa sản phẩm khỏi giỏ hàng thành công!' })
  })
  fastify.delete<{ Reply: MessageResType }>('/', {
    schema: { response: { 200: MessageRes } }
  }, async (request, reply) => {
    await clearCart(request.decodedAccessToken?.userId as string)
    reply.send({ message: 'Xóa giỏ hàng thành công!' })
  })
}
