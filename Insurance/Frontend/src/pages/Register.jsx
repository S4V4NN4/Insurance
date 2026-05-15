import React from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';

const { Title, Paragraph } = Typography;

const Register = () => {
    const navigate = useNavigate();

    const onFinish = async (values) => {
        const payload = {
            ...values,
            role: 'Client'
        };

        try {
            await axios.post('https://localhost:7234/api/authorization/register', payload);
            message.success('Регистрация прошла успешно! Теперь вы можете войти.');
            navigate('/login');
        } catch (error) {
            message.error(error.response?.data || 'Ошибка при регистрации');
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <Title className="auth-title">Регистрация</Title>
                    <Paragraph className="auth-subtitle">
                        Для регистрации укажите почту, на которую оформлен договор
                    </Paragraph>
                </div>

                <Form onFinish={onFinish} requiredMark={false} layout="vertical">
                    <Form.Item 
                        name="email" 
                        rules={[
                            { required: true, message: 'Введите почту' },
                            { type: 'email', message: 'Некорректный формат почты' }
                        ]}
                    >
                        <Input 
                            className="auth-input-field" 
                            prefix={<MailOutlined />} 
                            placeholder="Ваш Email (по договору)" 
                        />
                    </Form.Item>

                    <Form.Item 
                        name="username" 
                        rules={[{ required: true, message: 'Придумайте логин' }]}
                    >
                        <Input 
                            className="auth-input-field" 
                            prefix={<UserOutlined />} 
                            placeholder="Придумайте логин для входа" 
                        />
                    </Form.Item>

                    <Form.Item 
                        name="password" 
                        rules={[{ required: true, message: 'Введите пароль' }]}
                    >
                        <Input.Password 
                            className="auth-input-field" 
                            prefix={<LockOutlined />} 
                            placeholder="Придумайте пароль" 
                        />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block className="auth-action-btn">
                        Создать аккаунт
                    </Button>
                </Form>

                <div className="auth-footer-text">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;