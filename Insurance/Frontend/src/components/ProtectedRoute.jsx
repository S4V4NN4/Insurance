import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import axios from 'axios';

const ProtectedRoute = ({ user, allowedRoles, children }) => {
    const [status, setStatus] = useState('loading');

    useEffect(() => {
        const checkAccess = async () => {
            if (!user?.token) {
                setStatus('denied');
                return;
            }

            try {
                const response = await axios.get('https://localhost:7234/api/authorization/verify-role', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });

                const serverRole = response.data.role;

                if (allowedRoles.includes(serverRole)) {
                    setStatus('authorized');
                } else {
                    setStatus('denied');
                }
            } catch (error) {
                setStatus('denied');
            }
        };

        checkAccess();
    }, [user, allowedRoles]);

    if (status === 'loading') {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
                <Spin size="large" tip="Проверка безопасности..." />
            </div>
        );
    }

    if (status === 'denied') {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;