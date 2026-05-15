import React, { useState, useEffect } from 'react';
import { Typography, Row, Col, Tag, Empty, Spin, Timeline, Statistic, Space } from 'antd';
import * as Icons from '@ant-design/icons';
import axios from 'axios';
import '../styles/MyPolicies.css';

const { Title, Text, Paragraph } = Typography;

const MyPolicies = ({ user }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    axios.get('https://localhost:7234/api/client/my-detailed-info', {
      headers: { Authorization: `Bearer ${user.token}` }
    })
    .then(res => setData(res.data))
    .catch(err => console.error(err))
    .finally(() => setLoading(false));
  }, [user]);

  const getObjectIcon = (type) => {
    const t = type?.toLowerCase() || '';
    if (t.includes('авто') || t.includes('транспорт')) return <Icons.CarOutlined />;
    if (t.includes('жизнь') || t.includes('здоровье')) return <Icons.HeartOutlined />;
    if (t.includes('недвиж')) return <Icons.HomeOutlined />;
    return <Icons.SafetyOutlined />;
  };

  if (loading) return (
    <div className="policy-page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Spin size="large" tip="Загрузка данных..." />
    </div>
  );

  return (
    <div className="policy-page-wrapper">
      <header className="policy-page-header">
        <Title className="policy-page-title">Мои страховые полисы</Title>
        <Paragraph className="policy-page-subtitle">Управляйте своими страховками и отслеживайте страховые случаи онлайн</Paragraph>
      </header>

      {data.length === 0 ? (
        <div className="policy-main-card" style={{ padding: '50px', textAlign: 'center' }}>
          <Empty description="У вас пока нет активных полисов" />
        </div>
      ) : (
        data.map((policy) => (
          <div key={policy.policy_id || policy.policyId} className="policy-main-card">
            <div className="policy-card-header">
              <div>
                <span className="policy-number-label">Номер договора</span>
                <span className="policy-number-value">№ {policy.policy_id || policy.policyId}</span>
              </div>
              <Tag color={(policy.status || policy.Status) === 'Active' ? 'green' : 'default'} className="status-pill">
                {policy.status || policy.Status}
              </Tag>
            </div>

            <Row>
              <Col xs={24} md={7} className="policy-sidebar">
                <div className="policy-info-group">
                  <span className="policy-info-label">Страхователь</span>
                  <span className="policy-info-value">{policy.clientName || policy.ClientName}</span>
                </div>
                <div className="policy-info-group">
                  <span className="policy-info-label">Срок действия</span>
                  <span className="policy-info-value">
                    {new Date(policy.start_date || policy.startDate).toLocaleDateString()} — 
                    {new Date(policy.end_date || policy.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="policy-info-group">
                  <span className="policy-info-label">Общая сумма услуг</span>
                  <Statistic 
                    value={(policy.services || policy.Services || []).reduce((acc, curr) => acc + (curr.cost || curr.Cost), 0)} 
                    suffix="BYN" 
                    valueStyle={{ fontSize: '24px', fontWeight: '800', color: '#3b82f6' }}
                  />
                </div>
              </Col>

              <Col xs={24} md={17} className="policy-services-content">
                <Title level={5} style={{ marginBottom: '20px', color: '#475569' }}>Застрахованные объекты</Title>
                
                {(policy.services || policy.Services || []).map((service, idx) => (
                  <div key={idx} className="service-item-row">
                    <Row gutter={16} align="middle">
                      <Col>
                        <div className="service-icon-box">
                          {getObjectIcon(service.objectType || service.ObjectType)}
                        </div>
                      </Col>
                      <Col flex="auto">
                        <Title level={5} className="service-title">{service.service_name || service.serviceName}</Title>
                        <span className="service-meta">
                          {service.objectType || service.ObjectType} • {service.objectDescription || service.ObjectDescription}
                        </span>
                      </Col>
                      <Col style={{ textAlign: 'right' }}>
                        <Text strong style={{ fontSize: '16px' }}>{service.cost || service.Cost} BYN</Text>
                      </Col>
                    </Row>

                    {(service.claims || service.Claims || []).length > 0 && (
                      <div className="claims-history-box">
                        <Text strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>
                          <Icons.HistoryOutlined /> ИСТОРИЯ СЛУЧАЕВ:
                        </Text>
                        <Timeline 
                          items={(service.claims || service.Claims).map((claim, cIdx) => ({
                            color: (claim.claim_status || claim.claimStatus) === 'Settled' ? 'green' : 'blue',
                            children: (
                              <div key={cIdx}>
                                <Text strong>{new Date(claim.claim_date || claim.claimDate).toLocaleDateString()}</Text>
                                <Tag className="claim-tag" style={{ marginLeft: '10px' }}>{claim.claim_status || claim.claimStatus}</Tag>
                                <br />
                                <Text type="secondary">{claim.description || claim.Description}</Text>
                              </div>
                            )
                          }))}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </Col>
            </Row>
          </div>
        ))
      )}
    </div>
  );
};

export default MyPolicies;