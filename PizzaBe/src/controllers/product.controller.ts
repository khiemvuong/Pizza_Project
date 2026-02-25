import Product from '@/database/models/product.model'
import { CreateProductBodyType, UpdateProductBodyType } from '@/schemaValidations/product.schema'
import { StatusError } from '@/utils/errors'

export const getProductList = async () => {
  const products = await Product.find().sort({ createdAt: -1 }).lean()
  return products.map(p => ({ ...p, _id: p._id.toString() }))
}

export const getProductDetail = async (id: string) => {
  const product = await Product.findById(id).lean()
  if (!product) throw new StatusError({ message: 'Sản phẩm không tồn tại', status: 404 })
  return { ...product, _id: product._id.toString() }
}

export const createProduct = (data: CreateProductBodyType) => {
  return Product.create(data)
}

export const updateProduct = async (id: string, data: UpdateProductBodyType) => {
  const product = await Product.findByIdAndUpdate(id, data, { new: true })
  if (!product) throw new StatusError({ message: 'Sản phẩm không tồn tại', status: 404 })
  return product
}

export const deleteProduct = async (id: string) => {
  const product = await Product.findByIdAndDelete(id)
  if (!product) throw new StatusError({ message: 'Sản phẩm không tồn tại', status: 404 })
  return product
}
