import React, { useState, useEffect } from 'react';
import { Typography, Row, Col, Card, Button, List, Tag, Space, Spin } from 'antd';
import * as Icons from '@ant-design/icons'; 
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Home.css';

const { Title, Paragraph, Text } = Typography;

const Home = ({ user }) => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const publicServices = [
    { title: "Транспорт", icon: <Icons.CarOutlined />, type: "transport", desc: "ОСАГО, КАСКО и Зеленая карта онлайн" },
    { title: "Здоровье", icon: <Icons.HeartOutlined />, type: "health", desc: "Страхование от болезней и травм" },
    { title: "Недвижимость", icon: <Icons.HomeOutlined />, type: "realty", desc: "Защита квартиры, дома или дачи" },
    { title: "Путешествия", icon: <Icons.RocketOutlined />, type: "travel", desc: "Страховка для поездок по всему миру" }
  ];

  const publicNews = [
    "Обновлены тарифы на КАСКО: выгода до 15% для новых клиентов",
    "График работы офисов в праздничные дни",
    "Новая услуга: страхование домашних животных"
  ];

  useEffect(() => {
    if (!user) {
        setLoading(false);
        return;
    }

    const fetchMenu = async () => {
      try {
        const response = await axios.get('https://localhost:7234/api/authorization/menu', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMenuItems(response.data);
      } catch (error) {
        console.error("Ошибка при получении меню:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [user]);

  const NewsSection = () => (
    <section className="main-content-block">
      <Title level={2} className="block-title-centered">Новости и акции</Title>
      <Row gutter={[32, 32]} justify="center">
        {publicNews.map((item, i) => (
          <Col xs={24} md={7} key={i}>
            <Card className="news-card" hoverable bodyStyle={{padding: '40px 30px'}}>
              <Tag color="blue" className="news-tag">ИНФО</Tag>
              <Paragraph strong className="news-title">{item}</Paragraph>
              <Text type="secondary">Опубликовано сегодня • Читать 2 мин</Text>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );

  if (loading) {
    return (
      <div className="home-page-wrapper loading-state">
        <Spin size="large" tip="Подготовка рабочего пространства..." />
      </div>
    );
  }

  return (
    <div className="home-page-wrapper">
      
      {/* 1. HERO SECTION */}
      <section className="main-content-block">
        <div className="hero-container">
          <Title className="hero-title">
            {user ? `Добро пожаловать!` : "Страхование нового поколения"}
          </Title>
          <Paragraph className="hero-subtitle">
            {user 
              ? `Личный кабинет с множеством удобных инструментов.` 
              : "Управляйте защитой вашего имущества и здоровья в режиме реального времени через единую цифровую платформу."}
          </Paragraph>
          {!user && (
            <Button 
                type="primary" 
                size="large" 
                shape="round" 
                className="cta-button" 
                style={{marginTop: '32px'}}
                onClick={() => navigate('/register')}
            >
                Начать пользоваться
            </Button>
          )}
        </div>
      </section>

      {!user ? (
        <>
          <section className="main-content-block">
            <Row gutter={[40, 40]} justify="center">
              {[
                { icon: <Icons.SafetyOutlined />, title: "Безопасность", text: "Ваши данные и выплаты защищены государством" },
                { icon: <Icons.ThunderboltOutlined />, title: "Оперативность", text: "Мгновенное оформление и выплаты на карту" },
                { icon: <Icons.CustomerServiceOutlined />, title: "Доступность", text: "Поддержка специалистов 24/7 в любом мессенджере" }
              ].map((item, i) => (
                <Col xs={24} md={8} key={i} className="promo-col">
                  <div className="promo-icon-wrapper">{item.icon}</div>
                  <Title level={3}>{item.title}</Title>
                  <Text className="promo-text" type="secondary">{item.text}</Text>
                </Col>
              ))}
            </Row>
          </section>

          <section className="main-content-block">
            <Title level={2} className="block-title-centered">Наши услуги</Title>
            <Row gutter={[32, 32]} justify="center">
              {publicServices.map((s, i) => (
                <Col xs={24} sm={12} lg={5} key={i}>
                  <Card hoverable className={`service-card service-${s.type}`}>
                    <div className="service-icon-wrapper">{s.icon}</div>
                    <Title level={4} className="service-card-title">{s.title}</Title>
                    <Paragraph type="secondary" className="service-card-desc">{s.desc}</Paragraph>
                  </Card>
                </Col>
              ))}
            </Row>
          </section>

          <NewsSection />

          <section className="cta-registration-block">
            <Title level={2} className="cta-title">Еще не зарегистрированы?</Title>
            <Paragraph className="cta-desc">
              Получите доступ к онлайн-калькуляторам, истории ваших полисов и персональным скидкам.
            </Paragraph>
            <Button type="primary" size="large" shape="round" className="cta-button" onClick={() => navigate('/register')}>
              Создать аккаунт
            </Button>
          </section>
        </>
      ) : (
        <>
          <section className="main-content-block">
            <Title level={2} className="block-title-centered">Панель управления</Title>
            <Row gutter={[32, 32]} justify="center">
              {menuItems.map((item, index) => {
                const IconComponent = Icons[item.icon] || Icons.QuestionCircleOutlined;
                return (
                  <Col xs={24} sm={12} md={7} key={index}>
                    <Card 
                      hoverable 
                      onClick={() => navigate(item.link)}
                      className={`service-card service-${item.type}`}
                    >
                      <div className="service-icon-wrapper">
                        <IconComponent />
                      </div>
                      <Title level={4} className="service-card-title">{item.title}</Title>
                      <Paragraph type="secondary" className="service-card-desc">{item.desc}</Paragraph>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </section>

          <NewsSection />
          
          <section className="main-content-block">
            <Title level={3} className="block-title-centered">Центр уведомлений</Title>
            <div className="notification-container">
               <Paragraph style={{textAlign: 'center', color: '#8c8c8c'}}>На текущий момент важных уведомлений нет.</Paragraph>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;