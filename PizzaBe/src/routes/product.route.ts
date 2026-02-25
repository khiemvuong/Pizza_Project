import { createProduct, deleteProduct, getProductDetail, getProductList, updateProduct } from '@/controllers/product.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import { CreateProductBody, CreateProductBodyType, ProductListRes, ProductListResType, ProductParams, ProductParamsType, ProductRes, ProductResType, UpdateProductBody, UpdateProductBodyType } from '@/schemaValidations/product.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function productRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.get<{ Reply: ProductListResType }>('/', { schema: { response: { 200: ProductListRes } } }, async (request, reply) => {
    const products = await getProductList()
    reply.send({ data: products as any, message: 'Lấy danh sách sản phẩm thành công!' })
  })
  fastify.get<{ Params: ProductParamsType; Reply: ProductResType }>('/:id', { schema: { params: ProductParams, response: { 200: ProductRes } } }, async (request, reply) => {
    const product = await getProductDetail(request.params.id)
    reply.send({ data: product as any, message: 'Lấy thông tin sản phẩm thành công!' })
  })
  fastify.post<{ Body: CreateProductBodyType; Reply: ProductResType }>('', {
    schema: { body: CreateProductBody, response: { 200: ProductRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const product = await createProduct(request.body)
    reply.send({ data: product as any, message: 'Tạo sản phẩm thành công!' })
  })
  fastify.put<{ Params: ProductParamsType; Body: UpdateProductBodyType; Reply: ProductResType }>('/:id', {
    schema: { params: ProductParams, body: UpdateProductBody, response: { 200: ProductRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const product = await updateProduct(request.params.id, request.body)
    reply.send({ data: product as any, message: 'Cập nhật sản phẩm thành công!' })
  })
  fastify.delete<{ Params: ProductParamsType; Reply: ProductResType }>('/:id', {
    schema: { params: ProductParams, response: { 200: ProductRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const result = await deleteProduct(request.params.id)
    reply.send({ message: 'Xóa sản phẩm thành công!', data: result as any })
  })
}
