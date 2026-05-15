import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, ConfigProvider, Spin } from 'antd';

import AppHeader from './components/Header';
import AppFooter from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute'; 
import PublicRoute from './components/PublicRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MyPolicies from './pages/MyPolicies';

const StaffRegistration = lazy(() => import('./pages/StaffRegistration'));

const { Content } = Layout;

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Ошибка парсинга пользователя", e);
      }
    }
  }, []);

  return (
    <ConfigProvider theme={{ 
      token: { 
        colorPrimary: '#1890ff',
        borderRadius: 12,
      } 
    }}>
      <Router>
        <Layout style={{ minHeight: '100vh', background: '#eaecf0' }}>
          
          <AppHeader user={user} setUser={setUser} />

          <Content style={{ background: '#eaecf0', width: '100%' }}>
            <div style={{ minHeight: 'calc(100vh - 134px)' }}> 
              <Suspense fallback={
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
                  <Spin size="large" tip="Загрузка модуля..." />
                </div>
              }>
                <Routes>
                  <Route path="/" element={<Home user={user} />} />

                  <Route 
                    path="/login" 
                    element={
                      <PublicRoute user={user}>
                        <Login setUser={setUser} />
                      </PublicRoute>
                    } 
                  />

                  <Route 
                    path="/register" 
                    element={
                      <PublicRoute user={user}>
                        <Register />
                      </PublicRoute>
                    } 
                  />

                  <Route 
                    path="/my-policies" 
                    element={
                      <ProtectedRoute user={user} allowedRoles={['client', 'Client']}>
                        <MyPolicies user={user} />
                      </ProtectedRoute>
                    } 
                  />

                  <Route 
                    path="/staff-register" 
                    element={
                      <ProtectedRoute user={user} allowedRoles={['admin', 'Admin']}>
                        <StaffRegistration user={user} />
                      </ProtectedRoute>
                    } 
                  />
                  
                  <Route path="*" element={<Home user={user} />} />
                </Routes>
              </Suspense>
            </div>
          </Content>

          <AppFooter />
          
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;