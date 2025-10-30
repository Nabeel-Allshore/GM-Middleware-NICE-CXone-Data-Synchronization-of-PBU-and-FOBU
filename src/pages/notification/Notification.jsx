import React from "react";
import { Typography, Row, Col, Divider, Switch, Space, Spin } from "antd";
import { FaBell, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import { useSelector } from "react-redux";
import { useUser } from "../../hooks/useUser";
import { useAuthContext } from "../../context/AuthContext";

const { Title, Text } = Typography;

const Notification = () => {
  const user = useSelector((state) => state.user?.user);
  const { updateProfile, loading } = useUser();
  const { login: contextLogin } = useAuthContext();

  const handleToggleNotification = async (type) => {
    const payload = { [type]: !user[type] };
    const result = await updateProfile(payload, user?.UserId);
    if (result.success) {
      contextLogin(result.user, result.accessToken, result.refreshToken);
    }
  };

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<FaBell />}
        title="Notifications"
        subtitle="Manage your notification preferences for important events."
      />

      {loading ? (
        <div style={{ textAlign: "center", margin: "32px 0" }}>
          <Spin size="large" tip="Loading user preferences..." />
        </div>
      ) : (
        <Row gutter={[24, 24]}>
          {/* ✅ Access Change Notifications */}
          <Col xs={24} md={12}>
            <Title level={5}>Access Change Notifications</Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 12 }}
            >
              Get alerts when your access is added, updated, or removed.
            </Text>
            <Space>
              <Switch
                checked={user?.isNotificationAll}
                onChange={() => handleToggleNotification("isNotificationAll")}
              />
              <span>
                {user?.isNotificationAll ? (
                  <FaCheckCircle color="green" />
                ) : (
                  <FaTimesCircle color="red" />
                )}{" "}
                Enable Access Notifications
              </span>
            </Space>
          </Col>

          {/* Separator */}
          <Col span={24}>
            <Divider />
          </Col>

          {/* ✅ Sync Failure Notifications */}
          <Col xs={24} md={12}>
            <Title level={5}>Synchronization Failure Alerts</Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 12 }}
            >
              Receive an alert when a step in the synchronization job fails.
            </Text>
            <Space>
              <Switch
                checked={user?.isNotificationFailed}
                onChange={() =>
                  handleToggleNotification("isNotificationFailed")
                }
              />
              <span>
                {user?.isNotificationFailed ? (
                  <FaCheckCircle color="green" />
                ) : (
                  <FaTimesCircle color="red" />
                )}{" "}
                Enable Sync Failure Alerts
              </span>
            </Space>
          </Col>
        </Row>
      )}

      <Divider style={{ marginTop: 32 }} />
    </Space>
  );
};

export default Notification;
