import Customer from '@/database/models/customer.model'
import { CreateCustomerBodyType, UpdateCustomerBodyType } from '@/schemaValidations/customer.schema'
import { StatusError } from '@/utils/errors'

export const getCustomerList = () => {
  return Customer.find().populate('account_id', '-password').sort({ createdAt: -1 })
}

export const getCustomerDetail = async (id: string) => {
  const customer = await Customer.findById(id).populate('account_id', '-password')
  if (!customer) throw new StatusError({ message: 'Khách hàng không tồn tại', status: 404 })
  return customer
}

export const createCustomer = (data: CreateCustomerBodyType) => {
  return Customer.create(data)
}

export const updateCustomer = async (id: string, data: UpdateCustomerBodyType) => {
  const customer = await Customer.findByIdAndUpdate(id, data, { new: true }).populate('account_id', '-password')
  if (!customer) throw new StatusError({ message: 'Khách hàng không tồn tại', status: 404 })
  return customer
}

export const deleteCustomer = async (id: string) => {
  const customer = await Customer.findByIdAndDelete(id)
  if (!customer) throw new StatusError({ message: 'Khách hàng không tồn tại', status: 404 })
  return customer
}
