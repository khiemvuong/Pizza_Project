import Menu from '@/database/models/menu.model'
import { CreateMenuBodyType, UpdateMenuBodyType } from '@/schemaValidations/menu.schema'
import { StatusError } from '@/utils/errors'

export const getMenuList = async () => {
  const menus = await Menu.find().sort({ createdAt: -1 }).lean()
  return menus.map(m => ({ ...m, _id: m._id.toString() }))
}

export const getMenuDetail = async (id: string) => {
  const menu = await Menu.findById(id).lean()
  if (!menu) throw new StatusError({ message: 'Menu không tồn tại', status: 404 })
  return { ...menu, _id: menu._id.toString() }
}

export const createMenu = (data: CreateMenuBodyType) => {
  return Menu.create(data)
}

export const updateMenu = async (id: string, data: UpdateMenuBodyType) => {
  const menu = await Menu.findByIdAndUpdate(id, data, { new: true })
  if (!menu) throw new StatusError({ message: 'Menu không tồn tại', status: 404 })
  return menu
}

export const deleteMenu = async (id: string) => {
  const menu = await Menu.findByIdAndDelete(id)
  if (!menu) throw new StatusError({ message: 'Menu không tồn tại', status: 404 })
  return menu
}
