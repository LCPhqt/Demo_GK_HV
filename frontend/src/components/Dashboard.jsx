import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import '../styles/dashboard.css';

export default function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Verify token và lấy thông tin user từ server
        const response = await authAPI.getMe();
        if (response.data.user) {
          setUser(response.data.user);
          // Cập nhật localStorage với thông tin mới nhất
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }
      } catch (error) {
        // Token không hợp lệ, đăng xuất
        console.error('Lỗi xác thực:', error);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <div>Đang tải...</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Trang Chủ</h1>
        <button onClick={handleLogout} className="logout-btn">
          Đăng Xuất
        </button>
      </header>

      <div className="welcome-section">
        <h2>Chào mừng, {user?.name}!</h2>
        <div className="user-info">
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>ID:</strong> {user?.id}</p>
        </div>
      </div>
    </div>
  );
}