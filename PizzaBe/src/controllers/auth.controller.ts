import envConfig from '@/config'
import Account from '@/database/models/account.model'
import RefreshToken from '@/database/models/refreshToken.model'
import { LoginBodyType } from '@/schemaValidations/auth.schema'
import { RoleType, TokenPayload } from '@/types/jwt.types'
import { comparePassword } from '@/utils/crypto'
import { AuthError, EntityError } from '@/utils/errors'
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '@/utils/jwt'
import { addMilliseconds } from 'date-fns'
import ms from 'ms'

export const logoutController = async (refreshToken: string) => {
  await RefreshToken.deleteOne({ token: refreshToken })
  return 'Đăng xuất thành công'
}

export const loginController = async (body: LoginBodyType) => {
  const account = await Account.findOne({ email: body.email })
  if (!account) {
    throw new EntityError([{ field: 'email', message: 'Email không tồn tại' }])
  }
  const isPasswordMatch = await comparePassword(body.password, account.password)
  if (!isPasswordMatch) {
    throw new EntityError([{ field: 'password', message: 'Email hoặc mật khẩu không đúng' }])
  }
  const accessToken = signAccessToken({
    userId: account._id.toString(),
    role: account.role as RoleType
  })
  const refreshToken = signRefreshToken({
    userId: account._id.toString(),
    role: account.role as RoleType
  })
  const refreshTokenExpiresAt = addMilliseconds(new Date(), ms(envConfig.REFRESH_TOKEN_EXPIRES_IN))

  await RefreshToken.create({
    account_id: account._id,
    token: refreshToken,
    expiresAt: refreshTokenExpiresAt
  })
  return {
    account: {
      _id: account._id.toString(),
      username: account.username,
      email: account.email,
      role: account.role
    },
    accessToken,
    refreshToken
  }
}

export const refreshTokenController = async (refreshToken: string) => {
  let decodedRefreshToken: TokenPayload
  try {
    decodedRefreshToken = verifyRefreshToken(refreshToken)
  } catch (error) {
    throw new AuthError('Refresh token không hợp lệ')
  }
  const refreshTokenDoc = await RefreshToken.findOne({ token: refreshToken })
  if (!refreshTokenDoc) {
    throw new AuthError('Refresh token không tồn tại')
  }
  const account = await Account.findById(refreshTokenDoc.account_id)
  if (!account) {
    throw new AuthError('Tài khoản không tồn tại')
  }
  const newAccessToken = signAccessToken({
    userId: account._id.toString(),
    role: account.role as RoleType
  })
  const newRefreshToken = signRefreshToken(
    {
      userId: account._id.toString(),
      role: account.role as RoleType
    },
    {
      expiresIn: decodedRefreshToken.exp
    }
  )
  await RefreshToken.deleteOne({ token: refreshToken })
  await RefreshToken.create({
    account_id: account._id,
    token: newRefreshToken,
    expiresAt: refreshTokenDoc.expiresAt
  })
  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  }
}
