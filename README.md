# SOA Authentication Demo

Dự án demo hệ thống xác thực (Authentication) sử dụng kiến trúc SOA (Service-Oriented Architecture) với React frontend và Node.js/Express backend.

## Tính năng

- ✅ Đăng ký tài khoản (Register)
- ✅ Đăng nhập (Login)
- ✅ Đăng xuất (Logout)
- ✅ Xác thực JWT Token
- ✅ Bảo vệ routes với middleware
- ✅ Hash mật khẩu với bcrypt
- ✅ Validation form trên frontend
- ✅ Xử lý lỗi và token expiration
- ✅ Responsive UI

## Công nghệ sử dụng

### Backend
- Node.js
- Express.js
- MongoDB với Mongoose
- JWT (JSON Web Token)
- bcryptjs
- CORS
- dotenv

### Frontend
- React 19
- Axios
- React Router (nếu cần)
- CSS

## Cài đặt và chạy dự án

### Yêu cầu
- Node.js (v14 trở lên)
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

### 1. Clone repository
```bash
git clone <repository-url>
cd soa-auth-demo
```

### 2. Cài đặt Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend`:
```env
MONGODB_URI=mongodb://localhost:27017/soa-auth-demo
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production    --> vào link https://www.youtube.com/watch?v=33BUj_fLNgk&t=580s coi 13:31 Kết nối database MongoDB
PORT=5000
```

Chạy backend:
```bash
# Development mode (với nodemon)
npm run dev

# Production mode
npm start
```

Backend sẽ chạy tại `http://localhost:5000`

### 3. Cài đặt Frontend

```bash
cd frontend
npm install
```

Chạy frontend:
```bash
npm start
```

Frontend sẽ chạy tại `http://localhost:3000`

## Cấu trúc dự án

```
soa-auth-demo/
├── backend/
│   ├── config/
│   │   └── db.js           # Cấu hình kết nối MongoDB
│   ├── controllers/
│   │   └── authController.js  # Controller xử lý authentication
│   ├── middleware/
│   │   └── auth.js         # Middleware xác thực JWT
│   ├── models/
│   │   └── User.js         # Model User
│   ├── routes/
│   │   └── auth.js         # Routes authentication
│   ├── server.js           # Entry point backend
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js      # API service với axios
│   │   ├── styles/
│   │   │   ├── auth.css
│   │   │   └── dashboard.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## API Endpoints

### Public Routes

#### POST `/api/auth/register`
Đăng ký tài khoản mới
```json
{
  "name": "Nguyen Van A",
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Đăng kí thành công",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "Nguyen Van A",
    "email": "user@example.com"
  }
}
```

#### POST `/api/auth/login`
Đăng nhập
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Đăng nhập thành công",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "Nguyen Van A",
    "email": "user@example.com"
  }
}
```

### Protected Routes

#### GET `/api/auth/me`
Lấy thông tin user hiện tại (yêu cầu JWT token)

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "user": {
    "_id": "user_id",
    "name": "Nguyen Van A",
    "email": "user@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Bảo mật

- Mật khẩu được hash bằng bcryptjs trước khi lưu vào database
- JWT token được sử dụng để xác thực user
- Token hết hạn sau 7 ngày
- Middleware bảo vệ các routes cần xác thực
- CORS được cấu hình để chỉ cho phép frontend origin
- Validation trên cả frontend và backend

## Cách sử dụng

1. **Đăng ký tài khoản mới:**
   - Nhập tên, email và mật khẩu
   - Xác nhận mật khẩu
   - Click "Đăng Kí"

2. **Đăng nhập:**
   - Nhập email và mật khẩu
   - Click "Đăng Nhập"

3. **Dashboard:**
   - Sau khi đăng nhập thành công, bạn sẽ được chuyển đến Dashboard
   - Hiển thị thông tin user
   - Click "Đăng Xuất" để đăng xuất

## Lưu ý

- Đảm bảo MongoDB đang chạy trước khi start backend
- Thay đổi `JWT_SECRET` trong file `.env` thành một giá trị bảo mật trong production
- Cập nhật `MONGODB_URI` nếu sử dụng MongoDB Atlas hoặc MongoDB remote
- Frontend API URL được cấu hình trong `frontend/src/services/api.js`

## Xem dữ liệu người dùng

### Cách 1: Sử dụng MongoDB Compass (Khuyên dùng)

1. **Mở MongoDB Compass**
2. **Kết nối với MongoDB:**
   - Nếu dùng MongoDB local: `mongodb://localhost:27017`
   - Nếu dùng MongoDB Atlas: Dán connection string từ Atlas
3. **Chọn database:** `soa-auth-demo` (hoặc tên database trong MONGODB_URI)
4. **Chọn collection:** `users`
5. **Xem các documents** (dữ liệu user)

**Lưu ý:** MongoDB Compass chỉ là công cụ để **xem** dữ liệu, không phải nơi lưu trữ. Dữ liệu thực sự được lưu trong MongoDB database.

### Cách 2: Sử dụng script Node.js

```bash
cd backend
npm run view-users
```

Script này sẽ hiển thị:
- Danh sách tất cả users
- Thông tin database và collection
- Số lượng users

### Cách 3: Sử dụng MongoDB Shell (mongosh)

```bash
# Kết nối MongoDB
mongosh

# Chọn database
use soa-auth-demo

# Xem tất cả users
db.users.find().pretty()

# Đếm số users
db.users.countDocuments()
```

### Thông tin lưu trữ

- **Database name:** `soa-auth-demo` (từ MONGODB_URI trong file `.env`)
- **Collection name:** `users` (Mongoose tự động chuyển model "User" thành "users")
- **Vị trí lưu trữ:** 
  - Nếu dùng MongoDB local: Trên ổ cứng máy tính (thường là `C:\data\db\` trên Windows)
  - Nếu dùng MongoDB Atlas: Trên cloud server của MongoDB

Xem thêm chi tiết trong file `backend/DATA_STORAGE.md`

## Troubleshooting

### Backend không kết nối được MongoDB
- Kiểm tra MongoDB đã được cài đặt và đang chạy
- Kiểm tra `MONGODB_URI` trong file `.env`
- Kiểm tra port MongoDB (mặc định: 27017)

### Không thấy dữ liệu trong MongoDB Compass
- Đảm bảo đã chọn đúng database (`soa-auth-demo`)
- Đảm bảo đã chọn đúng collection (`users` - chữ thường, số nhiều)
- Kiểm tra MongoDB service đang chạy
- Thử đăng ký user mới và kiểm tra lại

### Lỗi CORS
- Kiểm tra cấu hình CORS trong `backend/server.js`
- Đảm bảo frontend origin được cho phép

### Token không hợp lệ
- Token có thể đã hết hạn (7 ngày)
- Đăng nhập lại để lấy token mới

## Tác giả

Dự án demo SOA Authentication

## License

ISC

## Muốn xem dữ liệu vào Thư mục spripts trong backend
-Tạo 1 teminal mới chạy: 
+ cd backend
+ npm run view-users

