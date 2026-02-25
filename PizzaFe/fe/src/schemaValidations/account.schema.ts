import z from 'zod'

export const AccountSchema = z.object({
  _id: z.string(),
  username: z.string(),
  email: z.string(),
  role: z.enum(['Admin', 'Employee', 'User']),
  avatar: z.string().nullable().optional()
})

export const AccountRes = z.object({ data: AccountSchema, message: z.string() })
export type AccountResType = z.TypeOf<typeof AccountRes>

export const AccountListRes = z.object({ data: z.array(AccountSchema), message: z.string() })
export type AccountListResType = z.TypeOf<typeof AccountListRes>

export const UpdateMeBody = z.object({
  name: z.string().min(2).max(256),
  avatar: z.string().optional()
})
export type UpdateMeBodyType = z.TypeOf<typeof UpdateMeBody>

export const ChangePasswordBody = z.object({
  oldPassword: z.string().min(6).max(100),
  password: z.string().min(6).max(100),
  confirmPassword: z.string().min(6).max(100)
})
export type ChangePasswordBodyType = z.TypeOf<typeof ChangePasswordBody>
