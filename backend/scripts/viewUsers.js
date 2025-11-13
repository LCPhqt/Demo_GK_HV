/**
 * Script để xem danh sách users trong database (bao gồm cả password)
 * Chạy: npm run view-users
 * hoặc: node scripts/viewUsers.js
 * 
 * ⚠️ CẢNH BÁO: Password được lưu dưới dạng plain text (KHÔNG AN TOÀN)
 * Chỉ sử dụng cho mục đích demo/học tập
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const viewUsers = async () => {
  try {
    console.log('Đang kết nối MongoDB...');
    console.log(`Connection URI: ${process.env.MONGODB_URI?.replace(/\/\/[^:]+:[^@]+@/, '//***:***@') || 'Chưa cấu hình'}\n`);

    // Kết nối MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Đã kết nối MongoDB thành công');
    console.log(`✓ Database: ${mongoose.connection.name}`);
    console.log(`✓ Host: ${mongoose.connection.host}`);
    console.log(`✓ Port: ${mongoose.connection.port}\n`);

    // Lấy danh sách users (bao gồm cả password - plain text)
    // Sử dụng select('+password') vì password có select: false trong schema
    const users = await User.find().select('+password');
    
    console.log('=== DANH SÁCH USERS ===');
    console.log(`Tổng số users: ${users.length}\n`);
    console.log('⚠️  CẢNH BÁO: Password được hiển thị dưới dạng plain text (KHÔNG AN TOÀN)\n');
    
    if (users.length === 0) {
      console.log('⚠️  Chưa có user nào trong database.');
      console.log('   Hãy đăng ký user mới qua frontend để thấy dữ liệu ở đây.\n');
    } else {
      users.forEach((user, index) => {
        console.log(`[User ${index + 1}]`);
        console.log(`  ID: ${user._id}`);
        console.log(`  Tên: ${user.name}`);
        console.log(`  Email: ${user.email}`);
        console.log(`  Password: ${user.password}`);
        console.log(`  Ngày tạo: ${user.createdAt?.toLocaleString('vi-VN') || 'N/A'}`);
        console.log(`  Ngày cập nhật: ${user.updatedAt?.toLocaleString('vi-VN') || 'N/A'}`);
        console.log('');
      });
    }

    // Thông tin database và collection
    console.log('=== THÔNG TIN DATABASE ===');
    console.log(`Database name: ${mongoose.connection.name}`);
    console.log(`Collection name: users`);
    console.log(`Connection state: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    
    // Đóng kết nối
    await mongoose.connection.close();
    console.log('\n✓ Đã đóng kết nối MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Lỗi:', error.message);
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n⚠️  MongoDB không chạy hoặc không thể kết nối.');
      console.error('   Hãy kiểm tra:');
      console.error('   1. MongoDB service đang chạy chưa?');
      console.error('   2. Connection string trong file .env có đúng không?');
      console.error('   3. Port MongoDB (mặc định: 27017) có đang được sử dụng không?');
    }
    process.exit(1);
  }
};

viewUsers();

