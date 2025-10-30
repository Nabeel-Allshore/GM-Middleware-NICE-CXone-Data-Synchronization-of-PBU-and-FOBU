import React from 'react';
import { Space } from 'antd';
import { Typography } from '../common';
import LogoSection from './LogoSection';
import CopyrightSection from './CopyrightSection';

const { Title, Text } = Typography;

const AuthCard = ({ 
  title, 
  subtitle, 
  children, 
  showLogo = true, 
  showCopyright = true,
  copyrightAnimationDelay = '0.5s' 
}) => {
  return (
    <Space direction="vertical" size="medium" style={{ width: '100%', textAlign: 'center' }}>
      {showLogo && <LogoSection />}
      
      <div>
        <Title level={2}>{title}</Title>
        <Text type="secondary">{subtitle}</Text>
      </div>

      {children}

      {showCopyright && <CopyrightSection animationDelay={copyrightAnimationDelay} />}
    </Space>
  );
};

export default AuthCard;
