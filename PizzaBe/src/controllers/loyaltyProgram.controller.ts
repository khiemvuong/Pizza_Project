import LoyaltyProgram from '@/database/models/loyaltyProgram.model'
import { CreateLoyaltyProgramBodyType, UpdateLoyaltyProgramBodyType } from '@/schemaValidations/loyaltyProgram.schema'
import { StatusError } from '@/utils/errors'

export const getLoyaltyProgramList = () => {
  return LoyaltyProgram.find().sort({ createdAt: -1 })
}

export const getLoyaltyProgramDetail = async (id: string) => {
  const program = await LoyaltyProgram.findById(id)
  if (!program) throw new StatusError({ message: 'Chương trình loyalty không tồn tại', status: 404 })
  return program
}

export const createLoyaltyProgram = (data: CreateLoyaltyProgramBodyType) => {
  return LoyaltyProgram.create(data)
}

export const updateLoyaltyProgram = async (id: string, data: UpdateLoyaltyProgramBodyType) => {
  const program = await LoyaltyProgram.findByIdAndUpdate(id, data, { new: true })
  if (!program) throw new StatusError({ message: 'Chương trình loyalty không tồn tại', status: 404 })
  return program
}

export const deleteLoyaltyProgram = async (id: string) => {
  const program = await LoyaltyProgram.findByIdAndDelete(id)
  if (!program) throw new StatusError({ message: 'Chương trình loyalty không tồn tại', status: 404 })
  return program
}
