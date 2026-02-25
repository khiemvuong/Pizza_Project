import {
  changePasswordController, createEmployeeAccount, deleteEmployeeAccount,
  getAccountList, getEmployeeAccount, getMeController, updateEmployeeAccount, updateMeController
} from '@/controllers/account.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import {
  AccountIdParam, AccountIdParamType, AccountListRes, AccountListResType,
  AccountRes, AccountResType, ChangePasswordBody, ChangePasswordBodyType,
  CreateEmployeeAccountBody, CreateEmployeeAccountBodyType,
  UpdateEmployeeAccountBody, UpdateEmployeeAccountBodyType,
  UpdateMeBody, UpdateMeBodyType
} from '@/schemaValidations/account.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function accountRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.addHook('preValidation', fastify.auth([requireLoginedHook]))

  fastify.get<{ Reply: AccountListResType }>('/', {
    schema: { response: { 200: AccountListRes } },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const accounts = await getAccountList(request.decodedAccessToken?.userId as string)
    reply.send({ data: accounts as any, message: 'Lấy danh sách tài khoản thành công' })
  })

  fastify.post<{ Body: CreateEmployeeAccountBodyType; Reply: AccountResType }>('/', {
    schema: { response: { 200: AccountRes }, body: CreateEmployeeAccountBody },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const account = await createEmployeeAccount(request.body)
    reply.send({ data: account as any, message: 'Tạo tài khoản thành công' })
  })

  fastify.get<{ Reply: AccountResType; Params: AccountIdParamType }>('/detail/:id', {
    schema: { response: { 200: AccountRes }, params: AccountIdParam },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const account = await getEmployeeAccount(request.params.id)
    reply.send({ data: account as any, message: 'Lấy thông tin tài khoản thành công' })
  })

  fastify.put<{ Reply: AccountResType; Params: AccountIdParamType; Body: UpdateEmployeeAccountBodyType }>('/detail/:id', {
    schema: { response: { 200: AccountRes }, params: AccountIdParam, body: UpdateEmployeeAccountBody },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const account = await updateEmployeeAccount(request.params.id, request.body)
    reply.send({ data: account as any, message: 'Cập nhật thành công' })
  })

  fastify.delete<{ Reply: AccountResType; Params: AccountIdParamType }>('/detail/:id', {
    schema: { response: { 200: AccountRes }, params: AccountIdParam },
    preValidation: fastify.auth([requireAdminHook])
  }, async (request, reply) => {
    const account = await deleteEmployeeAccount(request.params.id)
    reply.send({ data: account as any, message: 'Xóa thành công' })
  })

  fastify.get<{ Reply: AccountResType }>('/me', {
    schema: { response: { 200: AccountRes } }
  }, async (request, reply) => {
    const account = await getMeController(request.decodedAccessToken?.userId as string)
    reply.send({ data: account as any, message: 'Lấy thông tin thành công' })
  })

  fastify.put<{ Reply: AccountResType; Body: UpdateMeBodyType }>('/me', {
    schema: { response: { 200: AccountRes }, body: UpdateMeBody }
  }, async (request, reply) => {
    const result = await updateMeController(request.decodedAccessToken?.userId as string, request.body)
    reply.send({ data: result as any, message: 'Cập nhật thông tin thành công' })
  })

  fastify.put<{ Reply: AccountResType; Body: ChangePasswordBodyType }>('/change-password', {
    schema: { response: { 200: AccountRes }, body: ChangePasswordBody }
  }, async (request, reply) => {
    const result = await changePasswordController(request.decodedAccessToken?.userId as string, request.body)
    reply.send({ data: result as any, message: 'Đổi mật khẩu thành công' })
  })
}
