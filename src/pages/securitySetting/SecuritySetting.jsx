import React from "react";
import { Row, Col, Typography, Divider, Space } from "antd";
import { FaShieldAlt, FaKey, FaLaptop, FaCheckCircle } from "react-icons/fa";
import { SafetyOutlined } from "@ant-design/icons";
import { MdOutlineSecurity, MdDevices } from "react-icons/md";
import PageHeader from "../../components/PageHeader";

const { Title, Text } = Typography;

const SecuritySetting = () => {
  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<SafetyOutlined />}
        title="Security Settings"
        subtitle="Manage your security settings and account access."
      />

      {/* ✅ How You Sign In */}
      <div style={{ marginBottom: 32 }}>
        <Space
          align="center"
          style={{ marginBottom: 4, display: "flex", alignItems: "center" }}
        >
          <MdOutlineSecurity
            style={{ fontSize: 18, color: "#999", display: "flex" }}
          />
          <Title level={5} style={{ margin: 0, color: "#555" }}>
            How You Sign In
          </Title>
        </Space>
        <Text type="secondary" style={{ fontSize: 13 }}>
          Ensure you can always access your account by keeping this information
          up to date.
        </Text>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} md={12}>
            <Title level={5} style={{ fontWeight: 600 }}>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <FaShieldAlt className="text-warning" />
                2-Step Verification
              </span>
            </Title>
          </Col>
          <Col xs={24} md={12}>
            <Text type="success">
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <FaCheckCircle />
                Enabled since May 1, 2024
              </span>
            </Text>
          </Col>
        </Row>

        <Divider style={{ marginTop: 16 }} />
      </div>

      {/* ✅ Passkeys Section */}
      <div style={{ marginBottom: 32 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Title level={5}>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <FaKey className="text-primary" />
                Passkeys & Security Keys
              </span>
            </Title>
          </Col>
          <Col xs={24} md={12}>
            <Text>
              You have <strong>2 passkeys</strong> registered for your account.
            </Text>
          </Col>
        </Row>

        <Divider style={{ marginTop: 16 }} />
      </div>

      {/* ✅ Devices Section */}
      <div style={{ marginBottom: 32 }}>
        <Space style={{ marginBottom: 4, display: "flex" }}>
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <MdDevices style={{ fontSize: 18, color: "#999" }} />
            <Title level={5} style={{ margin: 0, color: "#555" }}>
              Your Devices
            </Title>
          </span>
        </Space>
        <Text type="secondary">
          Manage your signed-in sessions and devices.
        </Text>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} md={12}>
            <Text>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <FaLaptop className="text-primary" />
                <strong>2 Sessions</strong> on Mac devices
              </span>
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 13 }}>
              Mac OS, Mill Valley, CA, USA
            </Text>
          </Col>

          <Col xs={24} md={12}>
            <Text>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <FaLaptop className="text-success" />
                <strong>Your Current Session</strong>
              </span>
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 13 }}>
              Mac OS, California, USA – Last active: Jan 8
            </Text>
          </Col>
        </Row>

        <Divider style={{ marginTop: 16 }} />
      </div>
    </Space>
  );
};

export default SecuritySetting;
