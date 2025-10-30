import React from 'react';
import { Spin } from 'antd';

const PublicLayout = ({ children }) => {
  return (
    <div className="public-layout" style={{ width: '100%', minHeight: '100vh' }}>
      <Spin size="large" spinning={false}>
        {children}
      </Spin>
    </div>
  );
};

export default PublicLayout;
