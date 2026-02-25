# 🍕 Pizza Ordering System

Hệ thống đặt pizza trực tuyến fullstack với giao diện khách hàng, dashboard quản trị, và REST API backend.

## Tổng quan

| Thành phần   | Công nghệ                               | Thư mục           |
| ------------ | --------------------------------------- | ----------------- |
| **Backend**  | Fastify + TypeScript + MongoDB          | `PizzaBe/`        |
| **Frontend** | Next.js 16 + React 19 + Tailwind CSS v4 | `PizzaFe/my-app/` |

## Tính năng

### Khách hàng

- 🍕 Xem menu pizza theo danh mục
- 🛒 Thêm/sửa/xoá giỏ hàng
- 💳 Đặt hàng & thanh toán
- 📦 Theo dõi trạng thái đơn hàng
- 🎁 Sử dụng voucher giảm giá
- ⭐ Tích điểm khách hàng thân thiết

### Quản trị viên (Dashboard)

- 📊 Tổng quan hệ thống
- 📦 Quản lý đơn hàng (xem, cập nhật trạng thái)
- 🍕 Quản lý sản phẩm (CRUD)
- 📂 Quản lý danh mục menu
- 👤 Quản lý tài khoản nhân viên & khách hàng
- 🎫 Quản lý voucher & chương trình tích điểm
- 🥬 Quản lý nguyên liệu & nhà cung cấp
- 📷 Upload hình ảnh (ImageKit)

## Kiến trúc

```
PizzaProject/
├── PizzaBe/                 # Backend API (Fastify)
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── database/models/ # Mongoose models (12 models)
│   │   ├── routes/          # API routes (~45+ endpoints)
│   │   ├── schemaValidations/ # Zod schemas
│   │   └── ...
│   └── package.json
│
├── PizzaFe/                 # Frontend (Next.js)
│   └── my-app/
│       ├── src/
│       │   ├── app/         # Pages (App Router)
│       │   ├── services/    # API service layer
│       │   ├── store/       # Zustand state
│       │   ├── types/       # TypeScript types
│       │   └── ...
│       └── package.json
│
└── README.md                # File này
```

## Bắt đầu nhanh

### 1. Backend

```bash
cd PizzaBe
npm install

# Tạo file .env (xem PizzaBe/Readme.md)
npm run dev
# → http://localhost:4000
```

### 2. Frontend

```bash
cd PizzaFe/my-app
npm install

# Tạo file .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:4000" > .env.local

npm run dev
# → http://localhost:3000
```

### 3. Tài khoản test

| Role  | Email           | Password |
| ----- | --------------- | -------- |
| Admin | admin@order.com | 123456   |

## API Documentation

Xem chi tiết tại [PizzaBe/Readme.md](PizzaBe/Readme.md)

### Tóm tắt endpoints

| Resource         | Prefix              | Endpoints                       | Auth         |
| ---------------- | ------------------- | ------------------------------- | ------------ |
| Auth             | `/auth`             | login, logout, refresh-token    | Public/Login |
| Accounts         | `/accounts`         | CRUD + me + change-password     | Admin/Login  |
| Products         | `/products`         | CRUD                            | Public/Admin |
| Menus            | `/menus`            | CRUD                            | Public/Admin |
| Orders           | `/orders`           | CRUD + update status            | Login        |
| Cart             | `/cart`             | get, add, update, remove, clear | Login        |
| Customers        | `/customers`        | CRUD                            | Admin        |
| Ingredients      | `/ingredients`      | CRUD                            | Manager      |
| Suppliers        | `/suppliers`        | CRUD                            | Manager      |
| Vouchers         | `/vouchers`         | CRUD + validate                 | Public/Admin |
| Loyalty Programs | `/loyalty-programs` | CRUD                            | Admin        |
| Media            | `/media`            | upload                          | Login        |

## Biến môi trường

### Backend (`.env`)

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/pizza_db
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRES_IN=7d
INITIAL_EMAIL_OWNER=admin@order.com
INITIAL_PASSWORD_OWNER=123456
DOMAIN=localhost
PROTOCOL=http
UPLOAD_FOLDER=uploads
IMAGEKIT_PRIVATE_KEY=your_imagekit_key
```

### Frontend (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Hệ thống phân quyền (RBAC)

| Role                | Quyền hạn                                                |
| ------------------- | -------------------------------------------------------- |
| **Admin**           | Toàn quyền (sản phẩm, tài khoản, đơn hàng, voucher, ...) |
| **Manager**         | Quản lý nguyên liệu, nhà cung cấp                        |
| **Sales**           | Bán hàng                                                 |
| **Kitchen**         | Xử lý đơn hàng (bếp)                                     |
| **Delivery**        | Giao hàng                                                |
| **CustomerSupport** | Hỗ trợ khách hàng                                        |
| **Customer**        | Đặt hàng, giỏ hàng, theo dõi đơn                         |
