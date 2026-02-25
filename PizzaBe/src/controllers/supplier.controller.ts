import Supplier from '@/database/models/supplier.model'
import { CreateSupplierBodyType, UpdateSupplierBodyType } from '@/schemaValidations/supplier.schema'
import { StatusError } from '@/utils/errors'

export const getSupplierList = () => {
  return Supplier.find().sort({ createdAt: -1 })
}

export const getSupplierDetail = async (id: string) => {
  const supplier = await Supplier.findById(id)
  if (!supplier) throw new StatusError({ message: 'Nhà cung cấp không tồn tại', status: 404 })
  return supplier
}

export const createSupplier = (data: CreateSupplierBodyType) => {
  return Supplier.create(data)
}

export const updateSupplier = async (id: string, data: UpdateSupplierBodyType) => {
  const supplier = await Supplier.findByIdAndUpdate(id, data, { new: true })
  if (!supplier) throw new StatusError({ message: 'Nhà cung cấp không tồn tại', status: 404 })
  return supplier
}

export const deleteSupplier = async (id: string) => {
  const supplier = await Supplier.findByIdAndDelete(id)
  if (!supplier) throw new StatusError({ message: 'Nhà cung cấp không tồn tại', status: 404 })
  return supplier
}
