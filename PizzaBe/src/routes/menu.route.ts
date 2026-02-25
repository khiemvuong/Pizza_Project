import { createMenu, deleteMenu, getMenuDetail, getMenuList, updateMenu } from '@/controllers/menu.controller'
import { requireLoginedHook, requireAdminHook } from '@/hooks/auth.hooks'
import { CreateMenuBody, CreateMenuBodyType, MenuListRes, MenuListResType, MenuParams, MenuParamsType, MenuRes, MenuResType, UpdateMenuBody, UpdateMenuBodyType } from '@/schemaValidations/menu.schema'
import { FastifyInstance, FastifyPluginOptions } from 'fastify'

export default async function menuRoutes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.get<{ Reply: MenuListResType }>('/', { schema: { response: { 200: MenuListRes } } }, async (request, reply) => {
    const menus = await getMenuList()
    reply.send({ data: menus as any, message: 'Lấy danh sách menu thành công!' })
  })
  fastify.get<{ Params: MenuParamsType; Reply: MenuResType }>('/:id', { schema: { params: MenuParams, response: { 200: MenuRes } } }, async (request, reply) => {
    const menu = await getMenuDetail(request.params.id)
    reply.send({ data: menu as any, message: 'Lấy thông tin menu thành công!' })
  })
  fastify.post<{ Body: CreateMenuBodyType; Reply: MenuResType }>('', {
    schema: { body: CreateMenuBody, response: { 200: MenuRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const menu = await createMenu(request.body)
    reply.send({ data: menu as any, message: 'Tạo menu thành công!' })
  })
  fastify.put<{ Params: MenuParamsType; Body: UpdateMenuBodyType; Reply: MenuResType }>('/:id', {
    schema: { params: MenuParams, body: UpdateMenuBody, response: { 200: MenuRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const menu = await updateMenu(request.params.id, request.body)
    reply.send({ data: menu as any, message: 'Cập nhật menu thành công!' })
  })
  fastify.delete<{ Params: MenuParamsType; Reply: MenuResType }>('/:id', {
    schema: { params: MenuParams, response: { 200: MenuRes } },
    preValidation: fastify.auth([requireLoginedHook, requireAdminHook])
  }, async (request, reply) => {
    const result = await deleteMenu(request.params.id)
    reply.send({ message: 'Xóa menu thành công!', data: result as any })
  })
}
