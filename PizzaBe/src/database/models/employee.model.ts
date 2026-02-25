import mongoose, { Schema, Document } from 'mongoose'

export const EmployeeRoles = ['Sales', 'CustomerSupport', 'Kitchen', 'Delivery', 'Manager'] as const
export type EmployeeRole = (typeof EmployeeRoles)[number]

export interface IEmployee extends Document {
  employee_id: string
  birth_date?: Date
  gender?: string
  phone?: string
  role: EmployeeRole
  account_id: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const EmployeeSchema = new Schema<IEmployee>(
  {
    employee_id: { type: String, required: true, unique: true },
    birth_date: { type: Date, default: null },
    gender: { type: String, default: null },
    phone: { type: String, unique: true, sparse: true, default: null },
    role: { type: String, required: true, enum: EmployeeRoles },
    account_id: { type: Schema.Types.ObjectId, ref: 'Account', required: true }
  },
  { timestamps: true }
)

const Employee = mongoose.model<IEmployee>('Employee', EmployeeSchema)
export default Employee
