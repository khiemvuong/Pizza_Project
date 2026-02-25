# Hướng Dẫn Tích Hợp API (Pizza Project - Backend → Frontend)

Bên dưới là chi tiết đầy đủ các API, model, và kiểu dữ liệu (types) do Backend sử dụng (Zod Schema).  
Tất cả các endpoint thường trả về theo một chuẩn chung (Standard Response FORMAT):

```typescript
export interface ApiResponse<T = any> {
  message: string;
  data: T;
}
```

---

## 1. Authentication (`/auth`)

### 1.1. Đăng Nhập (`POST /auth/login`)

- **Payload (Body)**:

```typescript
export interface LoginBodyType {
  email: string; // Cần đúng định dạng email
  password: string; // Tối thiểu 6 ký tự, tối đa 100
}
```

- **Response (`200 OK`)**:

```typescript
interface LoginResType {
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    account: {
      _id: string;
      username: string;
      email: string;
      role: "Admin" | "Employee" | "User";
    };
  };
}
```

### 1.2. Đăng Xuất (`POST /auth/logout`)

_(Yêu cầu Access Token)_

- **Payload (Body)**:

```typescript
export interface LogoutBodyType {
  refreshToken: string;
}
```

### 1.3. Cấp mới Access Token (`POST /auth/refresh-token`)

- **Payload (Body)**:

```typescript
export interface RefreshTokenBodyType {
  refreshToken: string;
}
```

- **Response**: Trả về `accessToken` và `refreshToken` mới.

---

## 2. Quản Lý Tài Khoản (`/accounts`)

_(Prefix: `/accounts`)_

### 2.1. Lấy thông tin tài khoản hiện tại (`GET /me`)

_(Yêu cầu Access Token)_

- **Response Data**:

```typescript
export interface AccountType {
  _id: string;
  username: string;
  email: string;
  role: string;
  avatar: string | null;
}
```

### 2.2. Cập nhật cá nhân (`PUT /me`)

- **Payload (Body)**:

```typescript
export interface UpdateMeBodyType {
  name: string; // Độ dài 2 -> 256 ký tự
  avatar?: string; // Nếu có truyền, phải là URL hợp lệ
}
```

### 2.3. Đổi mật khẩu (`PUT /change-password`)

- **Payload (Body)**:

```typescript
export interface ChangePasswordBodyType {
  oldPassword: string; // Tối thiểu 6 ký tự
  password: string; // Mật khẩu mới
  confirmPassword: string; // Mật khẩu xác nhận phải trùng với `password`
}
```

_(Các API khác cho Admin bao gồm: `GET /`, `POST /`, `GET /detail/:id`, `PUT /detail/:id`, `DELETE /detail/:id` phục vụ quản lý nhân viên)._

---

## 3. Sản Phẩm (`/products`)

- **Endpoints CRUD cơ bản**:
  - `GET /` : Lấy danh sách sản phẩm
  - `GET /:id` : Chi tiết sản phẩm
  - `POST /` : Tạo mới (Admin)
  - `PUT /:id` : Cập nhật (Admin)
  - `DELETE /:id` : Xóa (Admin)

### Type Model:

```typescript
export interface ProductType {
  _id: string;
  product_name: string;
  price: number;
  description: string | null;
  image: string | null;
  size: string | null;
  menu_name: string | null;
  status: "Available" | "Unavailable" | "Draft";
  createdAt: Date;
  updatedAt: Date;
}
```

### Payload Create/Update:

```typescript
// Dùng cho POST /products (Thêm sản phẩm)
export interface CreateProductBodyType {
  product_name: string; // 1-256 ký tự
  price: number; // Chỉ nhận giá trị positive
  description?: string; // Max 10000 ký tự
  image?: string;
  size?: string;
  menu_name?: string;
  status?: "Available" | "Unavailable" | "Draft";
}

// Đối với PUT /products/:id (Update)
// Type truyền gửi tương tự tạo mới, nhưng tất cả các trường đều là "optional" (Chỉ map các giá trị cần thay đổi)
export type UpdateProductBodyType = Partial<CreateProductBodyType>;
```

---

## 4. Giỏ Hàng (`/cart`)

_(Prefix: `/cart` - Yêu cầu Login)_

- **Endpoints**:
  - `GET /`: Xem giỏ hàng cá nhân.
  - `DELETE /`: Xóa sạch giỏ hàng.
  - `POST /items`: Thêm item vào giỏ.
  - `PUT /items/:itemId`: Cập nhật số lượng của một sản phẩm trong giỏ.
  - `DELETE /items/:itemId`: Bỏ sản phẩm ra khỏi giỏ.

### Các Payload:

```typescript
// Thêm 1 sản phẩm vào giỏ
export interface AddToCartBodyType {
  product_id: string;
  quantity: number; // Tối thiểu là 1
}

// Chỉnh sửa số lượng sản phẩm trong giỏ
export interface UpdateCartItemBodyType {
  quantity: number; // Tối thiểu là 1
}
```

---

## 5. Đơn Hàng (`/orders`)

- **Endpoints CRUD cơ bản**: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`.

### Payload (Tạo Đơn Hàng Mới `POST /orders`):

```typescript
// Các item trong mảng `items`
export interface OrderItemSchemaType {
  product_id: string;
  product_name: string; // Tên hiển thị lúc chốt đơn
  price: number;
  quantity: number; // Tối thiểu = 1
}

export interface CreateOrderBodyType {
  customer_id: string; // UUID của khách hàng
  delivery_type: "Delivery" | "Takeaway" | "DineIn"; // (Giao hàng | Mang đi | Tại bàn)
  address?: string; // Dùng nếu là Delivery
  items: OrderItemSchemaType[]; // Mảng này phải có ít nhất 1 item (.min(1))
  voucher_id?: string;
  loyalty_program_id?: string;
  orderTotal?: number;
  discountAmount?: number;
  discountLytP?: number;
  finalPrice?: number;
  paid?: number;
}
```

### Payload Cập Nhật Status (`PUT /orders/:id`)

```typescript
export interface UpdateOrderStatusBodyType {
  status: "Pending" | "Processing" | "Delivered" | "Cancelled" | string; // Vui lòng đối chiếu hằng số `OrderStatusValues`
}
```

---

## 6. Khách Hàng (`/customers`)

- **Endpoints**: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`
- **Tạo Khách Hàng**:

```typescript
export interface CreateCustomerBodyType {
  customer_id: string; // ID hiển thị, min: 1, max: 10 chars
  account_id: string; // ObjectId liên kết với bảng Accounts
  loyalty_points?: number;
}
```

---

## 7. Nguyên Liệu (`/ingredients`)

- **Endpoints**: Dùng để quản lý kho nguyễn liệu (`GET /`, `POST /` v.v...)
- **Tạo Mới**:

```typescript
export interface CreateIngredientBodyType {
  name: string; // Max 255 chars
  quantity?: number;
  expiration_date?: string; // Khuyến khích ISO Format (Ví dụ: "YYYY-MM-DD")
}
```

---

## 8. Khuyến Mãi / Giảm Giá

### 8.1. Voucher (`/vouchers`)

```typescript
export interface CreateVoucherBodyType {
  code: string; // Mã voucher, min 1 -> max 50 chars
  description?: string;
  discount_type: "Percentage" | "FixedAmount"; // Loại giảm giá
  discount_value: number; // Khuyến mãi (Must be positive)
  min_order_value?: number; // Đơn tối thiểu cần đạt
  max_discount?: number; // Giảm Tối Đa
  start_date: string; // Date string
  end_date: string; // Date string
  usage_limit?: number; // Tổng số lượt có thể xài
  is_active?: boolean;
}
```

_(Cũng bao gồm API liên quan tới việc Validate Voucher)_

```typescript
export interface ValidateVoucherBodyType {
  code: string; // Trả về thông tin của Voucher đang validate
}
```

### 8.2. Loyalty Programs (`/loyalty-programs`)

```typescript
export interface CreateLoyaltyProgramBodyType {
  name: string; // Tên chương trình (max 255)
  description?: string;
  points_required: number; // Số điểm cần đổi (phải > 0)
  discount_type: "Percentage" | "FixedAmount";
  discount_value: number; // Mức giảm (phải > 0)
  is_active?: boolean;
}
```

---

## 9. API Khác

- **Menu (`/menus`)**: Quản lý Menu.
  Payload gồm: `menu_name` (string) và `description` (optional string).

- **Supplier (`/suppliers`)**: Quản lý Nhà Cung Cấp.
  Payload gồm: `supplier_name` (Tên NCC), và các tuỳ chọn: `phone`, `rating` (số), `supplier_address`, `email` hợp lệ, `description`.

- **Media (`/media/...`)**: Upload Image.
  Sau khi upload image, endpoint sẽ trả về `data: string` chính là **url** để show hình ảnh.

---

### Chú Ý Dành Cho Frontend:

1. Tất cả `id` được truyền vào trong các Route RESTParams (`/:id`) phải là ObjectId hợp lệ (hoặc theo Type Zod validate theo endpoint).
2. Xử lý Lỗi (Error Handling): Khi truyền sai Type, Fastify-Zod sẽ throw `400 Bad Request` dạng json chứa array message giải thích các field validation bị rớt. Hãy chuẩn bị các thông báo Handle Error Catch khi có `AxiosError.response.status === 400` nhé.
