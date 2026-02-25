import { createLoyaltyProgram, deleteLoyaltyProgram, getLoyaltyProgramDetail, getLoyaltyProgramList, updateLoyaltyProgram } from '@/controllers/loyaltyProgram.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import { CreateLoyaltyProgramBody, CreateLoyaltyProgramBodyType, LoyaltyProgramListRes, LoyaltyProgramListResType, LoyaltyProgramParams, LoyaltyProgramParamsType, LoyaltyProgramRes, LoyaltyProgramResType, UpdateLoyaltyProgramBody, UpdateLoyaltyProgramBodyType } from '@/schemaValidations/loyaltyProgram.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function loyaltyProgramRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook, requireAdminHook]))

  fastify.get<{ Reply: LoyaltyProgramListResType }>('/', { schema: { response: { 200: LoyaltyProgramListRes } } }, async (request, reply) => {
    const programs = await getLoyaltyProgramList()
    reply.send({ data: programs as any, message: 'Lấy danh sách chương trình loyalty thành công!' })
  })
  fastify.get<{ Params: LoyaltyProgramParamsType; Reply: LoyaltyProgramResType }>('/:id', { schema: { params: LoyaltyProgramParams, response: { 200: LoyaltyProgramRes } } }, async (request, reply) => {
    const program = await getLoyaltyProgramDetail(request.params.id)
    reply.send({ data: program as any, message: 'Lấy thông tin chương trình loyalty thành công!' })
  })
  fastify.post<{ Body: CreateLoyaltyProgramBodyType; Reply: LoyaltyProgramResType }>('', {
    schema: { body: CreateLoyaltyProgramBody, response: { 200: LoyaltyProgramRes } }
  }, async (request, reply) => {
    const program = await createLoyaltyProgram(request.body)
    reply.send({ data: program as any, message: 'Tạo chương trình loyalty thành công!' })
  })
  fastify.put<{ Params: LoyaltyProgramParamsType; Body: UpdateLoyaltyProgramBodyType; Reply: LoyaltyProgramResType }>('/:id', {
    schema: { params: LoyaltyProgramParams, body: UpdateLoyaltyProgramBody, response: { 200: LoyaltyProgramRes } }
  }, async (request, reply) => {
    const program = await updateLoyaltyProgram(request.params.id, request.body)
    reply.send({ data: program as any, message: 'Cập nhật chương trình loyalty thành công!' })
  })
  fastify.delete<{ Params: LoyaltyProgramParamsType; Reply: LoyaltyProgramResType }>('/:id', {
    schema: { params: LoyaltyProgramParams, response: { 200: LoyaltyProgramRes } }
  }, async (request, reply) => {
    const result = await deleteLoyaltyProgram(request.params.id)
    reply.send({ message: 'Xóa chương trình loyalty thành công!', data: result as any })
  })
}
