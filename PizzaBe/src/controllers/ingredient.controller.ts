import Ingredient from '@/database/models/ingredient.model'
import { CreateIngredientBodyType, UpdateIngredientBodyType } from '@/schemaValidations/ingredient.schema'
import { StatusError } from '@/utils/errors'

export const getIngredientList = () => {
  return Ingredient.find().sort({ createdAt: -1 })
}

export const getIngredientDetail = async (id: string) => {
  const ingredient = await Ingredient.findById(id)
  if (!ingredient) throw new StatusError({ message: 'Nguyên liệu không tồn tại', status: 404 })
  return ingredient
}

export const createIngredient = (data: CreateIngredientBodyType) => {
  return Ingredient.create(data)
}

export const updateIngredient = async (id: string, data: UpdateIngredientBodyType) => {
  const ingredient = await Ingredient.findByIdAndUpdate(id, data, { new: true })
  if (!ingredient) throw new StatusError({ message: 'Nguyên liệu không tồn tại', status: 404 })
  return ingredient
}

export const deleteIngredient = async (id: string) => {
  const ingredient = await Ingredient.findByIdAndDelete(id)
  if (!ingredient) throw new StatusError({ message: 'Nguyên liệu không tồn tại', status: 404 })
  return ingredient
}
