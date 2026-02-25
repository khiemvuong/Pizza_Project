import http from '@/lib/http';

export interface CustomerType {
  _id: string;
  customer_id: string;
  account_id: {
    _id: string;
    username: string;
    email: string;
    role: string;
    avatar: string | null;
  };
  loyalty_points: number;
  createdAt: string;
  updatedAt: string;
}

interface CustomerListRes {
  data: CustomerType[];
  message: string;
}

const customerApiRequest = {
  getAll: () => http.get<CustomerListRes>('/customers/'),
};

export default customerApiRequest;
