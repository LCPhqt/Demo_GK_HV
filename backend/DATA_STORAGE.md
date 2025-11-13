# Nơi lưu trữ dữ liệu người dùng

## Giải thích

**Dữ liệu KHÔNG được lưu trong MongoDB Compass!**

MongoDB Compass chỉ là một **công cụ GUI (Giao diện người dùng)** để xem và quản lý dữ liệu MongoDB. Dữ liệu thực sự được lưu trong **MongoDB Database**.

## Nơi lưu trữ dữ liệu

Dữ liệu được lưu trữ tại vị trí được cấu hình trong file `.env` của backend:

```env
MONGODB_URI=mongodb://localhost:27017/soa-auth-demo
```

### Các trường hợp:

#### 1. MongoDB Local (Trên máy của bạn)
- **Vị trí**: Dữ liệu được lưu trên ổ cứng máy tính của bạn
- **Đường dẫn mặc định** (Windows): `C:\data\db\`
- **Đường dẫn mặc định** (Mac/Linux): `/data/db/`
- **Database name**: `soa-auth-demo` (từ MONGODB_URI)
- **Collection name**: `users` (Mongoose tự động chuyển model "User" thành "users")

#### 2. MongoDB Atlas (Cloud)
- **Vị trí**: Dữ liệu được lưu trên server cloud của MongoDB
- **Database name**: Tên database trong connection string
- **Collection name**: `users`

## Cấu trúc lưu trữ

```
MongoDB Database: soa-auth-demo
  └── Collection: users
      └── Documents (các user):
          {
            _id: ObjectId("..."),
            name: "Nguyen Van A",
            email: "user@example.com",
            password: "password123",  // ⚠️ Plain text (KHÔNG AN TOÀN)
            createdAt: ISODate("2024-01-01T00:00:00.000Z"),
            updatedAt: ISODate("2024-01-01T00:00:00.000Z")
          }
```

## Cách xem dữ liệu

### Cách 1: Sử dụng MongoDB Compass

1. Mở MongoDB Compass
2. Kết nối với MongoDB:
   - Nếu dùng MongoDB local: `mongodb://localhost:27017`
   - Nếu dùng MongoDB Atlas: Dán connection string từ Atlas
3. Chọn database: `soa-auth-demo`
4. Chọn collection: `users`
5. Xem các documents (dữ liệu user)

### Cách 2: Sử dụng MongoDB Shell (mongosh)

```bash
# Kết nối MongoDB
mongosh

# Chọn database
use soa-auth-demo

# Xem tất cả users
db.users.find().pretty()

# Đếm số users
db.users.countDocuments()

# Xem một user cụ thể
db.users.findOne({ email: "user@example.com" })
```

### Cách 3: Sử dụng script Node.js

Chạy script để xem danh sách users:

```bash
cd backend
npm run view-users
```

## Lưu ý

1. **⚠️ Password được lưu dạng plain text**: Mật khẩu KHÔNG được hash, được lưu trực tiếp vào database (KHÔNG AN TOÀN)
   - ⚠️ CHỈ SỬ DỤNG CHO MỤC ĐÍCH DEMO/HỌC TẬP
   - ⚠️ KHÔNG SỬ DỤNG TRONG PRODUCTION
   - Trong production, phải sử dụng bcrypt để hash password
2. **Collection name**: Mongoose tự động chuyển model name "User" thành collection name "users" (số nhiều, chữ thường)
3. **Database name**: Được lấy từ MONGODB_URI trong file `.env`
4. **MongoDB Compass**: Chỉ là công cụ để xem dữ liệu, không phải nơi lưu trữ dữ liệu

## Kiểm tra dữ liệu đã được lưu chưa

1. Đảm bảo backend đang chạy
2. Đăng ký một user mới qua frontend
3. Mở MongoDB Compass và kiểm tra:
   - Database: `soa-auth-demo`
   - Collection: `users`
   - Sẽ thấy document mới với thông tin user vừa đăng ký

## Troubleshooting

### Không thấy dữ liệu trong MongoDB Compass

1. Kiểm tra MongoDB đang chạy:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   sudo systemctl status mongod
   ```

2. Kiểm tra connection string trong `.env` file
3. Kiểm tra database name có đúng không
4. Kiểm tra collection name là `users` (không phải `User`)

### Lỗi kết nối MongoDB

1. Kiểm tra MongoDB service đang chạy
2. Kiểm tra port MongoDB (mặc định: 27017)
3. Kiểm tra file `.env` có đúng format không

