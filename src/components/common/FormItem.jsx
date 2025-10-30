import React from 'react';
import { theme } from 'antd';

const FormItem = ({ 
  label, 
  error, 
  children, 
  className = '', 
  style = {},
  animated = true,
  animationDelay = '0s',
  required = false,
  tooltip,
  ...props 
}) => {
  const { token } = theme.useToken();

  const getCustomClasses = () => {
    const baseClass = 'ant-form-item gm-form-item';
    const animatedClass = animated ? 'form-item-animated' : '';
    
    return `${baseClass} ${animatedClass} ${className}`.trim();
  };

  const getCustomStyles = () => {
    const styles = { ...style };
    
    if (animated && animationDelay !== '0s') {
      styles.animationDelay = animationDelay;
    }
    
    return styles;
  };

  const getLabelStyles = () => {
    return {
      color: token.colorText,
    };
  };

  const getErrorStyles = () => {
    return {
      color: token.colorError,
    };
  };

  return (
    <div className={getCustomClasses()} style={getCustomStyles()} {...props}>
      {label && (
        <div className="ant-form-item-label gm-form-item-label">
          <label style={getLabelStyles()}>
            {required && <span className="ant-form-item-required" style={{ color: token.colorError }}>*</span>}
            {label}
            {tooltip && <span className="gm-form-item-tooltip">{tooltip}</span>}
          </label>
        </div>
      )}
      <div className="ant-form-item-control gm-form-item-control">
        <div className="ant-form-item-control-input gm-form-item-control-input">
          {children}
        </div>
        {error && (
          <div className="ant-form-item-explain ant-form-item-explain-error gm-form-item-error" style={{ textAlign: 'left', ...getErrorStyles() }}>
            <div role="alert">{error}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormItem;
