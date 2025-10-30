import React from "react";
import { Layout, Menu, Typography } from "antd";
import {
  SyncOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  HistoryOutlined,
  UserOutlined,
  SettingOutlined,
  TeamOutlined,
  PlusOutlined,
  EyeOutlined,
  NotificationOutlined,
  LockOutlined,
  SecurityScanFilled,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../../hooks/useTheme";
import { ROUTES } from "../../../config";
import "./Sidebar.scss";
import ChangePassword from "../../../pages/changePassword/ChangePassword";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const { Sider } = Layout;
const { Text } = Typography;

const Sidebar = ({ collapsed }) => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const userType = useSelector((state) => state.user.user.Type);
  const [selected, setSelected] = React.useState("sync-job");

  const location = useLocation();

  React.useEffect(() => {
    // Map routes to menu keys
    const routeKeyMap = [
      { key: "sync-job", path: "/dashboard" },
      { key: "sync-scheduler", path: ROUTES.PRIVATE.SYNC_SCHEDULER },
      { key: "sync-logs", path: ROUTES.PRIVATE.SYNC_LOGS },
      { key: "job-history", path: ROUTES.PRIVATE.JOB_HISTORY },
      { key: "user-profile", path: ROUTES.PRIVATE.USER_PROFILE },
      { key: "user-overview", path: ROUTES.PRIVATE.USER_MANAGEMENT.OVERVIEW },
      { key: "notification", path: ROUTES.PRIVATE.USER_MANAGEMENT.NOTIFICATION },
      { key: "change-password", path: ROUTES.PRIVATE.USER_MANAGEMENT.CHANGE_PASSWORD },
      { key: "add-user", path: ROUTES.PRIVATE.USER_MANAGEMENT.OVERVIEW, state: { isAddNewUser: true } },
    ];

    // Find the matching key for the current location
    let foundKey = "sync-job";
    for (const item of routeKeyMap) {
      if (
        location.pathname === item.path ||
        (item.state &&
          location.pathname === item.path &&
          location.state &&
          location.state.isAddNewUser)
      ) {
        foundKey = item.key;
        break;
      }
    }
    setSelected(foundKey);
    // eslint-disable-next-line
  }, [location]);


  const menuItems = [
    {
      key: "sync-job",
      icon: <SyncOutlined />,
      label: "Synchronization Dashboard",
      onClick: () => {
        navigate("/dashboard");
        setSelected("sync-job");
      },
    },
    {
      key: "sync-scheduler",
      icon: <ClockCircleOutlined />,
      label: "Synchronization Job Scheduler",
      onClick: () => {
        navigate(ROUTES.PRIVATE.SYNC_SCHEDULER);
        setSelected("sync-scheduler");
      },
    },
    {
      key: "sync-logs",
      icon: <FileTextOutlined />,
      label: "Synchronization Logs",
      onClick: () => {
        navigate(ROUTES.PRIVATE.SYNC_LOGS);
        setSelected("sync-logs");
      },
    },
    {
      key: "job-history",
      icon: <HistoryOutlined />,
      label: "History Logs",
      onClick: () => {
        navigate(ROUTES.PRIVATE.JOB_HISTORY);
        setSelected("job-history");
      },
    },
    {
      key: "user-profile",
      icon: <UserOutlined />,
      label: "User Profile",
      onClick: () => {
        navigate(ROUTES.PRIVATE.USER_PROFILE);
        setSelected("user-profile");
      },
    },
    {
      key: "nice-settings",
      icon: <SettingOutlined />,
      label: "NICE CXone Settings",
      onClick: () => {
        navigate(ROUTES.PRIVATE.NICE_SETTINGS);
      },
    },
    {
      key: "user-management",
      icon: <TeamOutlined />,
      label: "User Management",
      children: [
        {
          key: "user-overview",
          icon: <EyeOutlined />,
          label: "Overview",
          onClick: () => {
            navigate(ROUTES.PRIVATE.USER_MANAGEMENT.OVERVIEW);
            setSelected("user-overview");
          },
        },
        {
          key: "notification",
          icon: <NotificationOutlined />,
          label: "Notification",
          onClick: () => {
            navigate(ROUTES.PRIVATE.USER_MANAGEMENT.NOTIFICATION);
            setSelected("notification");
          },
        },
        ...(userType === "local"
          ? [
              {
                key: "change-password",
                icon: <LockOutlined />,
                label: "Change Password",
                onClick: () => {
                  navigate(ROUTES.PRIVATE.USER_MANAGEMENT.CHANGE_PASSWORD);
                  setSelected("change-password");
                },
              },
            ]
          : []),
        // {
        //   key: "add-user",
        //   icon: <PlusOutlined />,
        //   label: "Add New User",
        //   onClick: () => {
        //     navigate(ROUTES.PRIVATE.USER_MANAGEMENT.OVERVIEW, {
        //       state: { isAddNewUser: true },
        //     });
        //     setSelected("add-user");
        //   },
        // },
      ],
    },
  ];

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={280}
      collapsedWidth={80}
      className={`sidebar hide-scrollbar ${isDarkMode ? "dark" : "light"}`}
    >
      <div className={`sidebar-logo ${isDarkMode ? "dark" : "light"}`}>
        <img
          src="https://e7.pngegg.com/pngimages/557/923/png-clipart-nice-cxone-logo-landscape-tech-companies.png"
          alt="NICE CXone Logo"
          className={collapsed ? "collapsed" : "expanded"}
        />
      </div>

      <Menu
        mode="inline"
        selectedKeys={[selected]}
        defaultSelectedKeys={["sync-job"]}
        className="sidebar-menu"
        theme={isDarkMode ? "dark" : "light"}
        items={menuItems}
      />
    </Sider>
  );
};

export default Sidebar;
