import React, { useState, useEffect } from 'react';
import { ConfigProvider, theme } from 'antd';
import { ThemeContext } from '../hooks/useTheme';
import { COLORS } from './themeColors';

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const lightTheme = {
    token: {
      colorPrimary: COLORS.primary[500],
      colorSuccess: COLORS.secondary[500],
      colorWarning: COLORS.warning[500],
      colorError: COLORS.error[500],
      colorBgContainer: '#ffffff',
      colorBgLayout: '#f5f5f5',
      colorText: COLORS.neutral[800],
      colorTextSecondary: COLORS.neutral[600],
      borderRadius: 8,
      controlHeight: 40,
    },
    components: {
      Button: {
        borderRadius: 8,
        controlHeight: 40,
      },
      Input: {
        borderRadius: 8,
        controlHeight: 40,
      },
      Card: {
        borderRadius: 12,
      },
      Modal: {
        borderRadius: 12,
      },
    },
  };

  const darkTheme = {
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: COLORS.primary[400],
      colorSuccess: COLORS.secondary[400],
      colorWarning: COLORS.warning[400],
      colorError: COLORS.error[400],
      borderRadius: 8,
      controlHeight: 40,
    },
    components: {
      Button: {
        borderRadius: 8,
        controlHeight: 40,
      },
      Input: {
        borderRadius: 8,
        controlHeight: 40,
      },
      Card: {
        borderRadius: 12,
      },
      Modal: {
        borderRadius: 12,
      },
    },
  };

  const currentTheme = isDarkMode ? darkTheme : lightTheme;

  const value = {
    isDarkMode,
    toggleTheme,
    theme: currentTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      <ConfigProvider theme={currentTheme}>
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
