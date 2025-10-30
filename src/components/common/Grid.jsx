import React from 'react';
import { Row as AntRow, Col as AntCol } from 'antd';

const Row = ({
  align = 'top',
  gutter = 0,
  justify = 'start',
  wrap = true,
  className = '',
  style = {},
  children,
  ...props
}) => {
  const getCustomClasses = () => {
    const baseClass = 'gm-row';
    
    return `${baseClass} ${className}`.trim();
  };

  return (
    <AntRow
      align={align}
      gutter={gutter}
      justify={justify}
      wrap={wrap}
      className={getCustomClasses()}
      style={style}
      {...props}
    >
      {children}
    </AntRow>
  );
};

const Col = ({
  flex,
  offset = 0,
  order = 0,
  pull = 0,
  push = 0,
  span,
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
  className = '',
  style = {},
  children,
  ...props
}) => {
  const getCustomClasses = () => {
    const baseClass = 'gm-col';
    
    return `${baseClass} ${className}`.trim();
  };

  return (
    <AntCol
      flex={flex}
      offset={offset}
      order={order}
      pull={pull}
      push={push}
      span={span}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      className={getCustomClasses()}
      style={style}
      {...props}
    >
      {children}
    </AntCol>
  );
};

export { Row, Col };
