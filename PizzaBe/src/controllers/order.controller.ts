import Order from '@/database/models/order.model'
import { CreateOrderBodyType, UpdateOrderStatusBodyType } from '@/schemaValidations/order.schema'
import { StatusError } from '@/utils/errors'

export const getOrderList = (query: { customer_id?: string; status?: string }) => {
  const filter: any = {}
  if (query.customer_id) filter.customer_id = query.customer_id
  if (query.status) filter.status = query.status
  return Order.find(filter).sort({ createdAt: -1 })
}

export const getOrderDetail = async (id: string) => {
  const order = await Order.findById(id)
  if (!order) throw new StatusError({ message: 'Đơn hàng không tồn tại', status: 404 })
  return order
}

export const createOrder = (data: CreateOrderBodyType) => {
  return Order.create(data)
}

export const updateOrderStatus = async (id: string, data: UpdateOrderStatusBodyType) => {
  const order = await Order.findByIdAndUpdate(id, { status: data.status }, { new: true })
  if (!order) throw new StatusError({ message: 'Đơn hàng không tồn tại', status: 404 })
  return order
}
