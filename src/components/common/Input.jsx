import React from 'react';
import { Input as AntInput, theme } from 'antd';

const Input = ({
  type = 'text',
  size = 'large',
  placeholder = '',
  prefix,
  suffix,
  disabled = false,
  className = '',
  animated = true,
  error = false,
  value,
  onChange,
  onBlur,
  onFocus,
  name,
  ...props
}) => {
  const { token } = theme.useToken();

  const getCustomClasses = () => {
    const baseClass = 'gm-input';
    const animatedClass = animated ? 'animated-input' : '';
    const errorClass = error ? 'gm-input--error' : '';
    
    return `${baseClass} ${animatedClass} ${errorClass} ${className}`.trim();
  };

  const getStatus = () => {
    if (error) return 'error';
    return props.status;
  };

  const getCustomStyles = () => {
    return {
      borderRadius: token.borderRadius,
      ...props.style
    };
  };

  // Handle different input types
  if (type === 'password') {
    return (
      <AntInput.Password
        size={size}
        placeholder={placeholder}
        prefix={prefix}
        suffix={suffix}
        disabled={disabled}
        className={getCustomClasses()}
        style={getCustomStyles()}
        status={getStatus()}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        name={name}
        {...props}
      />
    );
  }

  if (type === 'textarea') {
    return (
      <AntInput.TextArea
        size={size}
        placeholder={placeholder}
        disabled={disabled}
        className={getCustomClasses()}
        style={getCustomStyles()}
        status={getStatus()}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        name={name}
        {...props}
      />
    );
  }

  return (
    <AntInput
      type={type}
      size={size}
      placeholder={placeholder}
      prefix={prefix}
      suffix={suffix}
      disabled={disabled}
      className={getCustomClasses()}
      style={getCustomStyles()}
      status={getStatus()}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      name={name}
      {...props}
    />
  );
};

// Export sub-components
Input.Password = AntInput.Password;
Input.TextArea = AntInput.TextArea;
Input.Search = AntInput.Search;

export default Input;
