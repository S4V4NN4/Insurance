import React from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';

const { Title, Paragraph } = Typography;

const Login = ({ setUser }) => {
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const response = await axios.post('https://localhost:7234/api/authorization/login', values);
            localStorage.setItem('user', JSON.stringify(response.data));
            setUser(response.data);
            message.success('Вход выполнен');
            navigate('/');
        } catch (error) {
            message.error(error.response?.data || 'Неверные данные');
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <Title className="auth-title">Вход в систему</Title>
                    <Paragraph className="auth-subtitle">Введите ваши данные для доступа</Paragraph>
                </div>

                <Form onFinish={onFinish} requiredMark={false}>
                    <Form.Item name="username" rules={[{ required: true, message: '!!!' }]}>
                        <Input 
                            className="auth-input-field" 
                            prefix={<UserOutlined />} 
                            placeholder="Логин" 
                        />
                    </Form.Item>

                    <Form.Item name="password" rules={[{ required: true, message: '!!!' }]}>
                        <Input.Password 
                            className="auth-input-field" 
                            prefix={<LockOutlined />} 
                            placeholder="Пароль" 
                        />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block className="auth-action-btn">
                        Войти
                    </Button>
                </Form>

                <div className="auth-footer-text">
                    Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;