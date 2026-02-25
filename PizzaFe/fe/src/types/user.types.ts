// Roles matching BE: Admin, Employee, User
export type UserRole = 'Admin' | 'Employee' | 'User';

export interface User {
  _id: string;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string | null;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: {
    accessToken: string;
    refreshToken: string;
    account: User;
  };
  message: string;
}

export interface RefreshTokenResponse {
  data: {
    accessToken: string;
    refreshToken: string;
  };
  message: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}

export interface UpdateMeBody {
  name: string;
  avatar?: string;
}

export interface ChangePasswordBody {
  oldPassword: string;
  password: string;
  confirmPassword: string;
}
