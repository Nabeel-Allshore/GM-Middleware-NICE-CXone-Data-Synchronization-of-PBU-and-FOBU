import React from 'react';
import { Card as AntCard, theme } from 'antd';

const Card = ({
  title,
  extra,
  bordered = true,
  hoverable = false,
  size = 'default',
  className = '',
  animated = false,
  style = {},
  children,
  actions,
  cover,
  ...props
}) => {
  const { token } = theme.useToken();

  const getCustomClasses = () => {
    const baseClass = 'gm-card';
    const animatedClass = animated ? 'animated-card' : '';
    
    return `${baseClass} ${animatedClass} ${className}`.trim();
  };

  const getCustomStyles = () => {
    return {
      borderRadius: token.borderRadiusLG,
      backgroundColor: token.colorBgContainer,
      ...style
    };
  };

  return (
    <AntCard
      title={title}
      extra={extra}
      bordered={bordered}
      hoverable={hoverable}
      size={size}
      className={getCustomClasses()}
      style={getCustomStyles()}
      actions={actions}
      cover={cover}
      {...props}
    >
      {children}
    </AntCard>
  );
};

export default Card;
