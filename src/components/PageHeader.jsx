import React from "react";
import { Typography, Divider, Grid } from "antd";
import { FaLock } from "react-icons/fa";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const PageHeader = ({ icon = <FaLock />, title, subtitle }) => {
  const screens = useBreakpoint();
  const isMobile = !screens.md;
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            color: "#1890ff",
            fontSize: 20,
            display: "flex",
            marginTop: 2,
          }}
        >
          {icon}
        </span>
        <Title level={isMobile ? 5 : 3} style={{ margin: 0, color: "#1890ff" }}>
          {title}
        </Title>
      </div>
      {subtitle && <Text type="secondary">{subtitle}</Text>}
      <Divider style={{ marginTop: 16 }} />
    </div>
  );
};

export default PageHeader;
