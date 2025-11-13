const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vui lòng cung cấp tên'],
    },
    email: {
      type: String,
      required: [true, 'Vui lòng cung cấp email'],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Vui lòng cung cấp mật khẩu'],
      minlength: 6,
      select: false,
    },
  },
  { timestamps: true }
);
// Hash password trước khi lưu
/*userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
      return next();
    }
    
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  });*/
  
  // Method so sánh password
// ⚠️ CẢNH BÁO: Password được lưu dưới dạng plain text (KHÔNG AN TOÀN)
// Chỉ sử dụng cho mục đích demo/học tập
// KHÔNG sử dụng trong production!

// Method so sánh password (so sánh plain text)
userSchema.methods.comparePassword = async function (enteredPassword) {
  return this.password === enteredPassword;
};

module.exports = mongoose.model('User', userSchema);