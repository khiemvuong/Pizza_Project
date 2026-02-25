import Voucher from '@/database/models/voucher.model'
import { CreateVoucherBodyType, UpdateVoucherBodyType, ValidateVoucherBodyType } from '@/schemaValidations/voucher.schema' 
import { StatusError } from '@/utils/errors'

export const getVoucherList = () => {
  return Voucher.find().sort({ createdAt: -1 })
}

export const getVoucherDetail = async (id: string) => {
  const voucher = await Voucher.findById(id)
  if (!voucher) throw new StatusError({ message: 'Voucher không tồn tại', status: 404 })
  return voucher
}

export const createVoucher = (data: CreateVoucherBodyType) => {
  return Voucher.create(data)
}

export const updateVoucher = async (id: string, data: UpdateVoucherBodyType) => {
  const voucher = await Voucher.findByIdAndUpdate(id, data, { new: true })
  if (!voucher) throw new StatusError({ message: 'Voucher không tồn tại', status: 404 })
  return voucher
}

export const deleteVoucher = async (id: string) => {
  const voucher = await Voucher.findByIdAndDelete(id)
  if (!voucher) throw new StatusError({ message: 'Voucher không tồn tại', status: 404 })
  return voucher
}

export const validateVoucher = async (code: string) => {
  const voucher = await Voucher.findOne({ code: code.toUpperCase(), is_active: true })
  if (!voucher) throw new StatusError({ message: 'Voucher không hợp lệ', status: 400 })
  const now = new Date()
  if (now < voucher.start_date || now > voucher.end_date) {
    throw new StatusError({ message: 'Voucher đã hết hạn', status: 400 })
  }
  if (voucher.usage_limit > 0 && voucher.used_count >= voucher.usage_limit) {
    throw new StatusError({ message: 'Voucher đã hết lượt sử dụng', status: 400 })
  }
  return voucher
}
