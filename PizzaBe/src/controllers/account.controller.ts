import envConfig from '@/config'
import { Role } from '@/constants/type'
import Account from '@/database/models/account.model'
import {
  ChangePasswordBodyType,
  CreateEmployeeAccountBodyType,
  UpdateEmployeeAccountBodyType,
  UpdateMeBodyType
} from '@/schemaValidations/account.schema'
import { comparePassword, hashPassword } from '@/utils/crypto'
import { EntityError, isDuplicateKeyError } from '@/utils/errors'
import { getChalk } from '@/utils/helpers'

export const initAdminAccount = async () => {
  const accountCount = await Account.countDocuments()
  if (accountCount === 0) {
    const hashedPassword = await hashPassword(envConfig.INITIAL_PASSWORD_OWNER)
    await Account.create({
      username: 'Admin',
      email: envConfig.INITIAL_EMAIL_OWNER,
      password: hashedPassword,
      role: Role.Admin
    })
    const chalk = await getChalk()
    console.log(
      chalk.bgCyan(
        `Khởi tạo tài khoản admin thành công: ${envConfig.INITIAL_EMAIL_OWNER}|${envConfig.INITIAL_PASSWORD_OWNER}`
      )
    )
  }
}

export const createEmployeeAccount = async (body: CreateEmployeeAccountBodyType) => {
  try {
    const hashedPassword = await hashPassword(body.password)
    const account = await Account.create({
      username: body.name,
      email: body.email,
      password: hashedPassword,
      role: Role.Sales,
      avatar: body.avatar
    })
    return account
  } catch (error: any) {
    if (isDuplicateKeyError(error)) {
      throw new EntityError([{ field: 'email', message: 'Email đã tồn tại' }])
    }
    throw error
  }
}

export const getEmployeeAccounts = async () => {
  const accounts = await Account.find({ role: { $ne: Role.Admin } })
    .select('-password')
    .sort({ createdAt: -1 })
  return accounts
}

export const getEmployeeAccount = async (accountId: string) => {
  const account = await Account.findById(accountId).select('-password')
  if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
  return account
}

export const getAccountList = async (accountId: string) => {
  const accounts = await Account.find({ _id: { $ne: accountId } })
    .select('-password')
    .sort({ createdAt: -1 })
  return accounts
}

export const updateEmployeeAccount = async (accountId: string, body: UpdateEmployeeAccountBodyType) => {
  try {
    const updateData: any = {
      username: body.name,
      email: body.email,
      avatar: body.avatar
    }
    if (body.changePassword && body.password) {
      updateData.password = await hashPassword(body.password)
    }
    const account = await Account.findByIdAndUpdate(accountId, updateData, { new: true }).select('-password')
    if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
    return account
  } catch (error: any) {
    if (isDuplicateKeyError(error)) {
      throw new EntityError([{ field: 'email', message: 'Email đã tồn tại' }])
    }
    throw error
  }
}

export const deleteEmployeeAccount = async (accountId: string) => {
  const account = await Account.findByIdAndDelete(accountId).select('-password')
  if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
  return account
}

export const getMeController = async (accountId: string) => {
  const account = await Account.findById(accountId).select('-password')
  if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
  return account
}

export const updateMeController = async (accountId: string, body: UpdateMeBodyType) => {
  const account = await Account.findByIdAndUpdate(
    accountId,
    { username: body.name, avatar: body.avatar },
    { new: true }
  ).select('-password')
  if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
  return account
}

export const changePasswordController = async (accountId: string, body: ChangePasswordBodyType) => {
  const account = await Account.findById(accountId)
  if (!account) throw new EntityError([{ field: 'id', message: 'Tài khoản không tồn tại' }])
  const isMatch = await comparePassword(body.oldPassword, account.password)
  if (!isMatch) {
    throw new EntityError([{ field: 'oldPassword', message: 'Mật khẩu cũ không đúng' }])
  }
  const hashedPassword = await hashPassword(body.password)
  const updatedAccount = await Account.findByIdAndUpdate(accountId, { password: hashedPassword }, { new: true }).select(
    '-password'
  )
  return updatedAccount
}
