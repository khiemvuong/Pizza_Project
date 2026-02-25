import { createSupplier, deleteSupplier, getSupplierDetail, getSupplierList, updateSupplier } from '@/controllers/supplier.controller'
import { requireLoginedHook, requireManagerHook } from '@/hooks/auth.hooks'
import { CreateSupplierBody, CreateSupplierBodyType, SupplierListRes, SupplierListResType, SupplierParams, SupplierParamsType, SupplierRes, SupplierResType, UpdateSupplierBody, UpdateSupplierBodyType } from '@/schemaValidations/supplier.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function supplierRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook, requireManagerHook]))

  fastify.get<{ Reply: SupplierListResType }>('/', { schema: { response: { 200: SupplierListRes } } }, async (request, reply) => {
    const suppliers = await getSupplierList()
    reply.send({ data: suppliers as any, message: 'Lấy danh sách nhà cung cấp thành công!' })
  })
  fastify.get<{ Params: SupplierParamsType; Reply: SupplierResType }>('/:id', { schema: { params: SupplierParams, response: { 200: SupplierRes } } }, async (request, reply) => {
    const supplier = await getSupplierDetail(request.params.id)
    reply.send({ data: supplier as any, message: 'Lấy thông tin nhà cung cấp thành công!' })
  })
  fastify.post<{ Body: CreateSupplierBodyType; Reply: SupplierResType }>('', {
    schema: { body: CreateSupplierBody, response: { 200: SupplierRes } }
  }, async (request, reply) => {
    const supplier = await createSupplier(request.body)
    reply.send({ data: supplier as any, message: 'Tạo nhà cung cấp thành công!' })
  })
  fastify.put<{ Params: SupplierParamsType; Body: UpdateSupplierBodyType; Reply: SupplierResType }>('/:id', {
    schema: { params: SupplierParams, body: UpdateSupplierBody, response: { 200: SupplierRes } }
  }, async (request, reply) => {
    const supplier = await updateSupplier(request.params.id, request.body)
    reply.send({ data: supplier as any, message: 'Cập nhật nhà cung cấp thành công!' })
  })
  fastify.delete<{ Params: SupplierParamsType; Reply: SupplierResType }>('/:id', {
    schema: { params: SupplierParams, response: { 200: SupplierRes } }
  }, async (request, reply) => {
    const result = await deleteSupplier(request.params.id)
    reply.send({ message: 'Xóa nhà cung cấp thành công!', data: result as any })
  })
}
