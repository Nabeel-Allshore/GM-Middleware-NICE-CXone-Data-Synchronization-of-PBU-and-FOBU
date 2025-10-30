import React from 'react';
import { Checkbox as AntCheckbox, theme } from 'antd';

const Checkbox = ({
  checked = false,
  defaultChecked = false,
  disabled = false,
  indeterminate = false,
  onChange,
  className = '',
  style = {},
  children,
  value,
  ...props
}) => {
  const { token } = theme.useToken();

  const getCustomClasses = () => {
    const baseClass = 'gm-checkbox';
    
    return `${baseClass} ${className}`.trim();
  };

  const getCustomStyles = () => {
    return {
      color: token.colorText,
      ...style
    };
  };

  return (
    <AntCheckbox
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      indeterminate={indeterminate}
      onChange={onChange}
      className={getCustomClasses()}
      style={getCustomStyles()}
      value={value}
      {...props}
    >
      {children}
    </AntCheckbox>
  );
};

// Export sub-components
Checkbox.Group = AntCheckbox.Group;

export default Checkbox;
