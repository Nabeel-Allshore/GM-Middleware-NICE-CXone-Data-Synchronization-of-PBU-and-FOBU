import React from 'react';
import { Button as AntButton, theme } from 'antd';

const Button = ({ 
  variant = 'primary',
  size = 'default',
  loading = false,
  disabled = false,
  block = false,
  icon,
  className = '',
  children,
  onClick,
  htmlType = 'button',
  ...props 
}) => {
  const { token } = theme.useToken();

  // Define button variants
  const getButtonType = () => {
    switch (variant) {
      case 'primary':
        return 'primary';
      case 'secondary':
        return 'default';
      case 'danger':
        return 'primary';
      case 'ghost':
        return 'ghost';
      case 'link':
        return 'link';
      default:
        return 'primary';
    }
  };

  // Define custom classes based on variant
  const getCustomClasses = () => {
    const baseClass = 'gm-button';
    const variantClass = `gm-button--${variant}`;
    
    let customClasses = `${baseClass} ${variantClass}`;
    
    if (variant === 'primary') {
      customClasses += ' login-button';
    }
    
    return `${customClasses} ${className}`.trim();
  };

  // Define custom styles for special variants with theme support
  const getCustomStyles = () => {
    if (variant === 'danger') {
      return {
        backgroundColor: token.colorError,
        borderColor: token.colorError,
        ...props.style
      };
    }
    
    return props.style;
  };

  return (
    <AntButton
      type={getButtonType()}
      size={size}
      loading={loading}
      disabled={disabled}
      block={block}
      icon={icon}
      htmlType={htmlType}
      className={getCustomClasses()}
      style={getCustomStyles()}
      onClick={onClick}
      {...props}
    >
      {children}
    </AntButton>
  );
};

export default Button;
