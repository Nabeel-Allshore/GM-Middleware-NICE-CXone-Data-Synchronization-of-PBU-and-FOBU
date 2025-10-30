import React from 'react';
import {
  Layout,
  Button,
  Avatar,
  Dropdown,
  Space,
  Typography,
  Grid,
  Menu,
} from 'antd';
import {
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../../context/AuthContext';
import { useTheme } from '../../../hooks/useTheme';
import { ROUTES } from '../../../config';
import './TopBar.scss';

const { Header } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const TopBar = ({ collapsed, onToggleCollapse }) => {
  const navigate = useNavigate();
  const { logout, user } = useAuthContext();
  const { isDarkMode } = useTheme();
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenu = (
    <Menu
      theme={isDarkMode ? 'dark' : 'light'}
      items={[
        {
          key: 'profile',
          icon: <UserOutlined />,
          label: 'User Profile',
          onClick: () => navigate(ROUTES.PRIVATE.PROFILE),
        },
        {
          key: 'settings',
          icon: <SettingOutlined />,
          label: 'Settings',
          onClick: () => navigate(ROUTES.PRIVATE.SETTINGS),
        },
        {
          type: 'divider',
        },
        {
          key: 'logout',
          icon: <LogoutOutlined />,
          label: 'Logout',
          onClick: handleLogout,
        },
      ]}
    />
  );

  return (
    <Header
      className={`topbar ${isDarkMode ? 'dark' : 'light'} ${
        collapsed ? 'collapsed' : 'expanded'
      }`}
    >
      <Space className="topbar-left">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleCollapse}
          className="menu-toggle-btn"
        />
        {!isMobile && (
          <Text className="topbar-title">NICE CXone Management Console</Text>
        )}
      </Space>

      <Space className="topbar-right">
        <Dropdown overlay={userMenu} placement="bottomRight">
          <Space className="user-dropdown">
            <Avatar
              size="small"
              icon={<UserOutlined />}
              className="user-avatar"
            />
            {!isMobile && (
              <Text className="user-name">
                {user?.FirstName || user?.UserEmail || 'User'}
              </Text>
            )}
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default TopBar;
