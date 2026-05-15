import React from 'react';
import { Form, Input, Button, Select, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import axios from 'axios';
import '../styles/Auth.css';

const { Title, Paragraph } = Typography;

const StaffRegistration = ({ user }) => {
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        try {
            await axios.post('https://localhost:7234/api/authorization/register', values, {
                headers: { Authorization: `Bearer ${user?.token || user?.Token}` }
            });
            message.success('Сотрудник успешно создан');
            form.resetFields();
        } catch (error) {
            message.error(error.response?.data || 'Ошибка при создании сотрудника');
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <Title className="auth-title">Персонал</Title>
                    <Paragraph className="auth-subtitle">
                        Создание учетной записи для нового сотрудника
                    </Paragraph>
                </div>

                <Form form={form} onFinish={onFinish} requiredMark={false} layout="vertical">
                    <Form.Item 
                        name="username" 
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input 
                            className="auth-input-field" 
                            prefix={<UserOutlined />} 
                            placeholder="Логин сотрудника" 
                        />
                    </Form.Item>

                    <Form.Item 
                        name="password" 
                        rules={[{ required: true, message: '' }]}
                    >
                        <Input.Password 
                            className="auth-input-field" 
                            prefix={<LockOutlined />} 
                            placeholder="Временный пароль" 
                        />
                    </Form.Item>

                    <Form.Item 
                        name="role" 
                        rules={[{ required: true, message: '' }]}
                    >
                        <Select 
                            className="auth-input-field" 
                            placeholder="Выберите должность"
                            dropdownStyle={{ borderRadius: '16px' }}
                        >
                            <Select.Option value="Admin">Администратор</Select.Option>
                            <Select.Option value="Manager">Менеджер</Select.Option>
                            <Select.Option value="PayoutSpec">Специалист по выплатам</Select.Option>
                        </Select>
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block className="auth-action-btn">
                        Зарегистрировать
                    </Button>
                </Form>
            </div>
        </div>
    );
};

export default StaffRegistration;