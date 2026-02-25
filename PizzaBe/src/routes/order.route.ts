import { createOrder, getOrderDetail, getOrderList, updateOrderStatus } from '@/controllers/order.controller'
import { requireLoginedHook } from '@/hooks/auth.hooks'
import { CreateOrderBody, CreateOrderBodyType, OrderListRes, OrderListResType, OrderParams, OrderParamsType, OrderRes, OrderResType, UpdateOrderStatusBody, UpdateOrderStatusBodyType } from '@/schemaValidations/order.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function orderRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook]))

  fastify.get<{ Reply: OrderListResType; Querystring: { customer_id?: string; status?: string } }>('/', {
    schema: { response: { 200: OrderListRes } }
  }, async (request, reply) => {
    const orders = await getOrderList(request.query)
    reply.send({ data: orders as any, message: 'Lấy danh sách đơn hàng thành công!' })
  })
  fastify.get<{ Params: OrderParamsType; Reply: OrderResType }>('/:id', {
    schema: { params: OrderParams, response: { 200: OrderRes } }
  }, async (request, reply) => {
    const order = await getOrderDetail(request.params.id)
    reply.send({ data: order as any, message: 'Lấy thông tin đơn hàng thành công!' })
  })
  fastify.post<{ Body: CreateOrderBodyType; Reply: OrderResType }>('', {
    schema: { body: CreateOrderBody, response: { 200: OrderRes } }
  }, async (request, reply) => {
    const order = await createOrder(request.body)
    reply.send({ data: order as any, message: 'Tạo đơn hàng thành công!' })
  })
  fastify.put<{ Params: OrderParamsType; Body: UpdateOrderStatusBodyType; Reply: OrderResType }>('/:id/status', {
    schema: { params: OrderParams, body: UpdateOrderStatusBody, response: { 200: OrderRes } }
  }, async (request, reply) => {
    const order = await updateOrderStatus(request.params.id, request.body)
    reply.send({ data: order as any, message: 'Cập nhật trạng thái đơn hàng thành công!' })
  })
}
