import React from 'react';
import { Layout, Button, Space, Tooltip } from 'antd';
import { 
  LogoutOutlined, 
  SafetyOutlined,
  LoginOutlined, 
  UserAddOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

const { Header } = Layout;

const AppHeader = ({ user, setUser }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <Header className="app-header">
      <div className="header-left">
        <div className="header-logo" onClick={() => navigate('/')}>
          <SafetyOutlined className="logo-icon" />
          <span className="logo-text">Insurance</span>
        </div>
      </div>

      <div className="header-right">
        {!user ? (
          <Space size="middle">
            <Tooltip title="Войти">
              <Button 
                type="text"
                onClick={() => navigate('/login')}
                className="auth-icon-button" 
                icon={<LoginOutlined className="large-header-icon" />} 
              />
            </Tooltip>

            <Tooltip title="Регистрация">
              <Button 
                type="text"
                onClick={() => navigate('/register')}
                className="auth-icon-button" 
                icon={<UserAddOutlined className="large-header-icon" />} 
              />
            </Tooltip>
          </Space>
        ) : (
          <Space size="large">
            <span className="user-display-name">{user.Username}</span>
            
            <Tooltip title="Выйти">
              <Button 
                type="text" 
                onClick={logout} 
                className="auth-icon-button"
                icon={<LogoutOutlined className="large-header-icon" style={{ color: '#ff4d4f' }} />} 
              />
            </Tooltip>
          </Space>
        )}
      </div>
    </Header>
  );
};

export default AppHeader;