import { createCustomer, deleteCustomer, getCustomerDetail, getCustomerList, updateCustomer } from '@/controllers/customer.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import { CreateCustomerBody, CreateCustomerBodyType, CustomerListRes, CustomerListResType, CustomerParams, CustomerParamsType, CustomerRes, CustomerResType, UpdateCustomerBody, UpdateCustomerBodyType } from '@/schemaValidations/customer.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function customerRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook]))

  fastify.get<{ Reply: CustomerListResType }>('/', {
    schema: { response: { 200: CustomerListRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const customers = await getCustomerList()
    reply.send({ data: customers as any, message: 'Lấy danh sách khách hàng thành công!' })
  })
  fastify.get<{ Params: CustomerParamsType; Reply: CustomerResType }>('/:id', {
    schema: { params: CustomerParams, response: { 200: CustomerRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const customer = await getCustomerDetail(request.params.id)
    reply.send({ data: customer as any, message: 'Lấy thông tin khách hàng thành công!' })
  })
  fastify.post<{ Body: CreateCustomerBodyType; Reply: CustomerResType }>('', {
    schema: { body: CreateCustomerBody, response: { 200: CustomerRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const customer = await createCustomer(request.body)
    reply.send({ data: customer as any, message: 'Tạo khách hàng thành công!' })
  })
  fastify.put<{ Params: CustomerParamsType; Body: UpdateCustomerBodyType; Reply: CustomerResType }>('/:id', {
    schema: { params: CustomerParams, body: UpdateCustomerBody, response: { 200: CustomerRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const customer = await updateCustomer(request.params.id, request.body)
    reply.send({ data: customer as any, message: 'Cập nhật khách hàng thành công!' })
  })
  fastify.delete<{ Params: CustomerParamsType; Reply: CustomerResType }>('/:id', {
    schema: { params: CustomerParams, response: { 200: CustomerRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const result = await deleteCustomer(request.params.id)
    reply.send({ message: 'Xóa khách hàng thành công!', data: result as any })
  })
}
