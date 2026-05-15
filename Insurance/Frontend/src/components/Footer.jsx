import React from 'react';
import { Layout } from 'antd';

const { Footer } = Layout;

const AppFooter = () => {
  return (
    <Footer style={{ 
      textAlign: 'center', 
      background: '#001529', 
      color: 'rgba(255,255,255,0.45)',
      padding: '20px 50px'
    }}>
      Insurance System CMS ©{new Date().getFullYear()} | Enterprise Solution
    </Footer>
  );
};

export default AppFooter;