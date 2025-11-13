import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from './components/Dashboard';
import { authAPI } from './services/api';
import './App.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Verify token với server
          await authAPI.getMe();
          setIsLoggedIn(true);
        } catch (error) {
          // Token không hợp lệ, xóa token
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setIsLoggedIn(false);
        }
      } else {
        setIsLoggedIn(false);
      }
      setIsChecking(false);
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowRegister(false);
  };

  if (isChecking) {
    return (
      <div className="app">
        <div style={{ textAlign: 'center', padding: '50px' }}>Đang kiểm tra...</div>
      </div>
    );
  }

  return (
    <div className="app">
      {isLoggedIn ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <div className="auth-wrapper">
          {showRegister ? (
            <RegisterForm onSuccess={() => setIsLoggedIn(true)} />
          ) : (
            <LoginForm onSuccess={() => setIsLoggedIn(true)} />
          )}
          <p className="toggle-auth">
            {showRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}
            <button
              onClick={() => setShowRegister(!showRegister)}
              className="toggle-btn"
            >
              {showRegister ? 'Đăng Nhập' : 'Đăng Kí'}
            </button>
          </p>
        </div>
      )}
    </div>
  );
}