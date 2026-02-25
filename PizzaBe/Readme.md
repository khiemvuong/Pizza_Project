# 🍕 Pizza Ordering API — Backend

REST API server cho hệ thống đặt pizza trực tuyến, được xây dựng bằng **Fastify** + **TypeScript** + **MongoDB**.

## Tech Stack

| Thành phần       | Công nghệ                                             |
| ---------------- | ----------------------------------------------------- |
| Runtime          | Node.js + TypeScript (ES2022)                         |
| Framework        | Fastify v4.27                                         |
| Database         | MongoDB (Mongoose v9)                                 |
| Authentication   | JWT (access + refresh token) via `fast-jwt`           |
| Password Hashing | bcryptjs                                              |
| Validation       | Zod + `fastify-type-provider-zod`                     |
| File Upload      | `@fastify/multipart` + ImageKit                       |
| Security         | `@fastify/helmet`, `@fastify/cors`, `@fastify/cookie` |

## Cài đặt & Chạy

### Yêu cầu

- Node.js >= 18
- MongoDB (local hoặc Atlas)
- ImageKit account (cho upload ảnh)

### 1. Clone & Install

```bash
cd PizzaBe
npm install
```

### 2. Tạo file `.env`

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/pizza_db
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRES_IN=7d
GUEST_ACCESS_TOKEN_EXPIRES_IN=1d
GUEST_REFRESH_TOKEN_EXPIRES_IN=30d
INITIAL_EMAIL_OWNER=admin@order.com
INITIAL_PASSWORD_OWNER=123456
DOMAIN=localhost
PROTOCOL=http
UPLOAD_FOLDER=uploads
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

### 3. Chạy Development

```bash
npm run dev
```

Server khởi chạy tại `http://localhost:4000`

### 4. Build & Production

```bash
npm run build
npm start
```

## Scripts

| Script                 | Mô tả                                      |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Chạy dev server (nodemon + tsx hot-reload) |
| `npm run build`        | Build TypeScript → `dist/`                 |
| `npm start`            | Chạy production từ `dist/`                 |
| `npm run lint`         | Kiểm tra ESLint                            |
| `npm run lint:fix`     | Tự động fix ESLint                         |
| `npm run prettier`     | Kiểm tra code format                       |
| `npm run prettier:fix` | Tự động format code                        |

## Tài khoản Admin mặc định

Khi server khởi chạy lần đầu, tự động tạo tài khoản admin:

- **Email:** `admin@order.com`
- **Password:** `123456`

## Authentication

Sử dụng JWT Bearer Token trong header `Authorization`:

```
Authorization: Bearer <accessToken>
```

### Flow

1. `POST /auth/login` → nhận `accessToken` + `refreshToken`
2. Gửi `accessToken` trong header mỗi request cần xác thực
3. Khi access token hết hạn, gọi `POST /auth/refresh-token` với `refreshToken` để lấy cặp token mới
4. `POST /auth/logout` kèm `refreshToken` để huỷ session

## Format Response

Định dạng trả về luôn là JSON với trường `message`. Ngoài ra có thể có `data` hoặc `errors`.

**Thành công:**

```json
{
  "data": {
    "_id": "...",
    "product_name": "Margherita",
    "price": 150000,
    "image": "https://ik.imagekit.io/...",
    "status": "Available",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  },
  "message": "Tạo sản phẩm thành công!"
}
```

**Lỗi validation (422):**

```json
{
  "message": "A validation error occurred when validating the body...",
  "errors": [
    {
      "code": "invalid_type",
      "expected": "number",
      "received": "undefined",
      "path": ["price"],
      "message": "Required",
      "field": "price"
    }
  ],
  "statusCode": 422
}
```

**Lỗi khác:**

```json
{
  "message": "Không tìm thấy dữ liệu!",
  "statusCode": 404
}
```

## API Endpoints

Base URL: `http://localhost:4000`

### Auth — `/auth`

| Method | Endpoint              | Mô tả         | Auth   |
| ------ | --------------------- | ------------- | ------ |
| POST   | `/auth/login`         | Đăng nhập     | Public |
| POST   | `/auth/logout`        | Đăng xuất     | Login  |
| POST   | `/auth/refresh-token` | Làm mới token | Public |

### Accounts — `/accounts`

| Method | Endpoint                    | Mô tả                      | Auth  |
| ------ | --------------------------- | -------------------------- | ----- |
| GET    | `/accounts/`                | Danh sách tài khoản        | Admin |
| POST   | `/accounts/`                | Tạo tài khoản nhân viên    | Admin |
| GET    | `/accounts/detail/:id`      | Chi tiết tài khoản         | Admin |
| PUT    | `/accounts/detail/:id`      | Cập nhật tài khoản         | Admin |
| DELETE | `/accounts/detail/:id`      | Xoá tài khoản              | Admin |
| GET    | `/accounts/me`              | Thông tin cá nhân          | Login |
| PUT    | `/accounts/me`              | Cập nhật thông tin cá nhân | Login |
| PUT    | `/accounts/change-password` | Đổi mật khẩu               | Login |

### Products — `/products`

| Method | Endpoint        | Mô tả              | Auth   |
| ------ | --------------- | ------------------ | ------ |
| GET    | `/products/`    | Danh sách sản phẩm | Public |
| GET    | `/products/:id` | Chi tiết sản phẩm  | Public |
| POST   | `/products`     | Tạo sản phẩm       | Admin  |
| PUT    | `/products/:id` | Cập nhật sản phẩm  | Admin  |
| DELETE | `/products/:id` | Xoá sản phẩm       | Admin  |

### Menus — `/menus`

| Method | Endpoint     | Mô tả          | Auth   |
| ------ | ------------ | -------------- | ------ |
| GET    | `/menus/`    | Danh sách menu | Public |
| GET    | `/menus/:id` | Chi tiết menu  | Public |
| POST   | `/menus`     | Tạo menu       | Admin  |
| PUT    | `/menus/:id` | Cập nhật menu  | Admin  |
| DELETE | `/menus/:id` | Xoá menu       | Admin  |

### Orders — `/orders`

| Method | Endpoint             | Mô tả                                        | Auth  |
| ------ | -------------------- | -------------------------------------------- | ----- |
| GET    | `/orders/`           | Danh sách đơn hàng (`?customer_id=&status=`) | Login |
| GET    | `/orders/:id`        | Chi tiết đơn hàng                            | Login |
| POST   | `/orders`            | Tạo đơn hàng                                 | Login |
| PUT    | `/orders/:id/status` | Cập nhật trạng thái                          | Login |

### Cart — `/cart`

| Method | Endpoint              | Mô tả           | Auth  |
| ------ | --------------------- | --------------- | ----- |
| GET    | `/cart/`              | Lấy giỏ hàng    | Login |
| POST   | `/cart/items`         | Thêm vào giỏ    | Login |
| PUT    | `/cart/items/:itemId` | Cập nhật item   | Login |
| DELETE | `/cart/items/:itemId` | Xoá item        | Login |
| DELETE | `/cart/`              | Xoá toàn bộ giỏ | Login |

### Customers — `/customers`

| Method | Endpoint         | Mô tả                | Auth  |
| ------ | ---------------- | -------------------- | ----- |
| GET    | `/customers/`    | Danh sách khách hàng | Admin |
| GET    | `/customers/:id` | Chi tiết khách hàng  | Admin |
| POST   | `/customers`     | Tạo khách hàng       | Admin |
| PUT    | `/customers/:id` | Cập nhật khách hàng  | Admin |
| DELETE | `/customers/:id` | Xoá khách hàng       | Admin |

### Ingredients — `/ingredients`

| Method | Endpoint           | Mô tả                 | Auth    |
| ------ | ------------------ | --------------------- | ------- |
| GET    | `/ingredients/`    | Danh sách nguyên liệu | Manager |
| GET    | `/ingredients/:id` | Chi tiết nguyên liệu  | Manager |
| POST   | `/ingredients`     | Tạo nguyên liệu       | Manager |
| PUT    | `/ingredients/:id` | Cập nhật nguyên liệu  | Manager |
| DELETE | `/ingredients/:id` | Xoá nguyên liệu       | Manager |

### Suppliers — `/suppliers`

| Method | Endpoint         | Mô tả                  | Auth    |
| ------ | ---------------- | ---------------------- | ------- |
| GET    | `/suppliers/`    | Danh sách nhà cung cấp | Manager |
| GET    | `/suppliers/:id` | Chi tiết nhà cung cấp  | Manager |
| POST   | `/suppliers`     | Tạo nhà cung cấp       | Manager |
| PUT    | `/suppliers/:id` | Cập nhật nhà cung cấp  | Manager |
| DELETE | `/suppliers/:id` | Xoá nhà cung cấp       | Manager |

### Vouchers — `/vouchers`

| Method | Endpoint             | Mô tả             | Auth   |
| ------ | -------------------- | ----------------- | ------ |
| GET    | `/vouchers/`         | Danh sách voucher | Public |
| GET    | `/vouchers/:id`      | Chi tiết voucher  | Public |
| POST   | `/vouchers/validate` | Kiểm tra voucher  | Public |
| POST   | `/vouchers`          | Tạo voucher       | Admin  |
| PUT    | `/vouchers/:id`      | Cập nhật voucher  | Admin  |
| DELETE | `/vouchers/:id`      | Xoá voucher       | Admin  |

### Loyalty Programs — `/loyalty-programs`

| Method | Endpoint                | Mô tả                  | Auth  |
| ------ | ----------------------- | ---------------------- | ----- |
| GET    | `/loyalty-programs/`    | Danh sách chương trình | Admin |
| GET    | `/loyalty-programs/:id` | Chi tiết chương trình  | Admin |
| POST   | `/loyalty-programs`     | Tạo chương trình       | Admin |
| PUT    | `/loyalty-programs/:id` | Cập nhật chương trình  | Admin |
| DELETE | `/loyalty-programs/:id` | Xoá chương trình       | Admin |

### Media — `/media`

| Method | Endpoint        | Mô tả                            | Auth  |
| ------ | --------------- | -------------------------------- | ----- |
| POST   | `/media/upload` | Upload ảnh (multipart, max 10MB) | Login |

### Static — `/static`

| Method | Endpoint      | Mô tả           | Auth   |
| ------ | ------------- | --------------- | ------ |
| GET    | `/static/:id` | Lấy file upload | Public |

### Test

| Method | Endpoint | Mô tả        |
| ------ | -------- | ------------ |
| GET    | `/test`  | Health check |

## Database Models

| Model              | Mô tả         | Trường chính                                                        |
| ------------------ | ------------- | ------------------------------------------------------------------- |
| **Account**        | Tài khoản     | `username`, `email`, `password`, `role`, `avatar`                   |
| **Employee**       | Nhân viên     | `employee_id`, `role`, `account_id`, `phone`, `gender`              |
| **Customer**       | Khách hàng    | `customer_id`, `account_id`, `loyalty_points`                       |
| **Product**        | Sản phẩm      | `product_name`, `price`, `image`, `size`, `menu_name`, `status`     |
| **Menu**           | Danh mục      | `menu_name`, `description`                                          |
| **Order**          | Đơn hàng      | `customer_id`, `items[]`, `status`, `delivery_type`, `finalPrice`   |
| **Cart**           | Giỏ hàng      | `customer_id`, `items[]`, `subTotal`, `finalPrice`                  |
| **Ingredient**     | Nguyên liệu   | `name`, `quantity`, `expiration_date`                               |
| **Supplier**       | Nhà cung cấp  | `supplier_name`, `email`, `phone`, `rating`                         |
| **Voucher**        | Mã giảm giá   | `code`, `discount_type`, `discount_value`, `start_date`, `end_date` |
| **LoyaltyProgram** | Tích điểm     | `name`, `points_required`, `discount_type`, `discount_value`        |
| **RefreshToken**   | Refresh token | `token`, `account_id`, `expiresAt`                                  |

## Roles

| Role              | Mô tả                             |
| ----------------- | --------------------------------- |
| `Admin`           | Toàn quyền hệ thống               |
| `Manager`         | Quản lý nguyên liệu, nhà cung cấp |
| `Sales`           | Bán hàng                          |
| `CustomerSupport` | Hỗ trợ khách hàng                 |
| `Kitchen`         | Bếp                               |
| `Delivery`        | Giao hàng                         |
| `Customer`        | Khách hàng                        |

## Cấu trúc thư mục

```
src/
├── config.ts              # Env config (Zod validated)
├── index.ts               # Server entry point
├── type.d.ts              # Fastify type augmentation
├── constants/type.ts      # Enums (Role, Status, etc.)
├── controllers/           # Business logic
├── database/models/       # Mongoose models
├── hooks/                 # Fastify hooks (auth)
├── libs/                  # Third-party libs (ImageKit)
├── plugins/               # Fastify plugins
├── routes/                # Route definitions
├── schemaValidations/     # Zod request/response schemas
├── types/                 # TypeScript types
└── utils/                 # Helpers (JWT, crypto, errors)
```
