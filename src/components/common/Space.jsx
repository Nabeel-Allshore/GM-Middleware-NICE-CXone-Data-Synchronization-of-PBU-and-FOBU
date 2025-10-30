import React from 'react';
import { Space as AntSpace } from 'antd';

const Space = ({
  align = 'center',
  direction = 'horizontal',
  size = 'small',
  split,
  wrap = false,
  className = '',
  style = {},
  children,
  ...props
}) => {
  const getCustomClasses = () => {
    const baseClass = 'gm-space';
    const directionClass = `gm-space--${direction}`;
    
    return `${baseClass} ${directionClass} ${className}`.trim();
  };

  return (
    <AntSpace
      align={align}
      direction={direction}
      size={size}
      split={split}
      wrap={wrap}
      className={getCustomClasses()}
      style={style}
      {...props}
    >
      {children}
    </AntSpace>
  );
};

export default Space;
