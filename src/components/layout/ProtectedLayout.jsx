import React, { useState, useEffect } from "react";
import { Layout, Grid } from "antd";
import { useTheme } from "../../hooks/useTheme";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

const { Content } = Layout;
const { useBreakpoint } = Grid;

const ProtectedLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { isDarkMode } = useTheme();
  const screens = useBreakpoint();

  const sidebarWidth = collapsed ? 80 : 280;
  const topbarHeight = 64;
  const isMobile = !screens.md; // less than 992px

  // Auto collapse sidebar on mobile
  useEffect(() => {
    if (isMobile) setCollapsed(true);
    else setCollapsed(false);
  }, [isMobile]);

  // Apply theme attribute to body
  useEffect(() => {
    document.body.setAttribute("data-theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout style={{ minHeight: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <Layout
        style={{
          marginLeft: isMobile ? 0 : sidebarWidth,
          minHeight: "100vh",
          transition: "margin-left 0.3s ease",
          background: isDarkMode ? "#141414" : "#f5f5f5",
          overflow: "hidden",
          paddingTop: topbarHeight,
          paddingRight: !isMobile && 48,
        }}
      >
        {/* TopBar */}
        <TopBar collapsed={collapsed} onToggleCollapse={toggleSidebar} />

        {/* Content */}
        <Content
          style={{
            margin: isMobile ? 16 : 24,
            padding: isMobile ? 16 : 24,
            background: isDarkMode ? "#1f1f1f" : "#fff",
            borderRadius: !isMobile && 8,
            boxShadow: isDarkMode
              ? "0 2px 8px rgba(0, 0, 0, 0.3)"
              : "0 2px 8px rgba(0, 0, 0, 0.1)",
            overflowY: "auto",
            minHeight: `calc(100vh - ${topbarHeight + (isMobile ? 32 : 48)}px)`,
            maxWidth: "100%",
            marginLeft: "auto",
            marginRight: "auto",
            zIndex: 1,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default ProtectedLayout;
