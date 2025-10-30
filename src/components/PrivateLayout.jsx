import React from 'react';
import { ProtectedLayout } from './layout';

const PrivateLayout = ({ children }) => {
  return <ProtectedLayout>{children}</ProtectedLayout>;
};

export default PrivateLayout;
