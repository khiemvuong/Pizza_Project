import { createVoucher, deleteVoucher, getVoucherDetail, getVoucherList, updateVoucher, validateVoucher } from '@/controllers/voucher.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import { CreateVoucherBody, CreateVoucherBodyType, ValidateVoucherBody, ValidateVoucherBodyType, VoucherListRes, VoucherListResType, VoucherParams, VoucherParamsType, VoucherRes, VoucherResType, UpdateVoucherBody, UpdateVoucherBodyType } from '@/schemaValidations/voucher.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function voucherRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.get<{ Reply: VoucherListResType }>('/', { schema: { response: { 200: VoucherListRes } } }, async (request, reply) => {
    const vouchers = await getVoucherList()
    reply.send({ data: vouchers as any, message: 'Lấy danh sách voucher thành công!' })
  })
  fastify.get<{ Params: VoucherParamsType; Reply: VoucherResType }>('/:id', { schema: { params: VoucherParams, response: { 200: VoucherRes } } }, async (request, reply) => {
    const voucher = await getVoucherDetail(request.params.id)
    reply.send({ data: voucher as any, message: 'Lấy thông tin voucher thành công!' })
  })
  fastify.post<{ Body: ValidateVoucherBodyType; Reply: VoucherResType }>('/validate', {
    schema: { body: ValidateVoucherBody, response: { 200: VoucherRes } }
  }, async (request, reply) => {
    const voucher = await validateVoucher(request.body.code)
    reply.send({ data: voucher as any, message: 'Voucher hợp lệ!' })
  })
  fastify.post<{ Body: CreateVoucherBodyType; Reply: VoucherResType }>('', {
    schema: { body: CreateVoucherBody, response: { 200: VoucherRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const voucher = await createVoucher(request.body)
    reply.send({ data: voucher as any, message: 'Tạo voucher thành công!' })
  })
  fastify.put<{ Params: VoucherParamsType; Body: UpdateVoucherBodyType; Reply: VoucherResType }>('/:id', {
    schema: { params: VoucherParams, body: UpdateVoucherBody, response: { 200: VoucherRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const voucher = await updateVoucher(request.params.id, request.body)
    reply.send({ data: voucher as any, message: 'Cập nhật voucher thành công!' })
  })
  fastify.delete<{ Params: VoucherParamsType; Reply: VoucherResType }>('/:id', {
    schema: { params: VoucherParams, response: { 200: VoucherRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const result = await deleteVoucher(request.params.id)
    reply.send({ message: 'Xóa voucher thành công!', data: result as any })
  })
}
