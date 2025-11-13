const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ MongoDB kết nối thành công:', conn.connection.host);
    return conn;
  } catch (error) {
    console.error('✗ MongoDB kết nối thất bại:', error);
    process.exit(1);
  }
};

module.exports = connectDB;