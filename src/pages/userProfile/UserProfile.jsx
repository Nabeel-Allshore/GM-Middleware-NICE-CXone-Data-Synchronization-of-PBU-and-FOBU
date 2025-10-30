import React, { useEffect, useState } from "react";
import {
  Card,
  Typography,
  Space,
  Button,
  Form,
  Avatar,
  Upload,
  message,
  Row,
  Col,
  Switch,
} from "antd";
import {
  EditOutlined,
  SaveOutlined,
  CameraOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Input, Select } from "../../components/common";
import { useSelector } from "react-redux";
import { useAuthContext } from "../../context/AuthContext";
import { useUser } from "../../hooks/useUser";
import PageHeader from "../../components/PageHeader";

const { Title, Text } = Typography;

const UserProfile = () => {
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(false);
  const [autoTimezone, setAutoTimezone] = useState(true);

  const { login: contextLogin } = useAuthContext();
  const { updateProfile } = useUser();
  const user = useSelector((state) => state.user?.user);

  const [profileData, setProfileData] = useState({
    firstName: user?.FirstName,
    lastName: user?.LastName,
    email: user?.UserEmail,
    language: "english",
    timezone: user?.timezone || "UTC",
  });

  useEffect(() => {
    if (autoTimezone) {
      const browserTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setProfileData((prev) => ({
        ...prev,
        timezone: browserTZ,
      }));
      form.setFieldValue("timezone", browserTZ);
    }
  }, [autoTimezone]);

  const handleEdit = () => setEditing(true);

  const handleSave = async () => {
    const values = await form.validateFields();

    const { firstName, lastName } = values;
    const payload = { firstName, lastName };
    const result = await updateProfile(payload, user?.UserId);
    if (result.success) {
      contextLogin(result.user, result.accessToken, result.refreshToken);
    }
    setEditing(false);
  };

  const handleCancel = () => {
    setEditing(false);
    form.resetFields();
  };

  const handleAvatarUpload = (info) => {
    if (info.file.status === "done") {
      message.success("Avatar updated successfully");
    }
  };

  const uploadProps = {
    name: "avatar",
    action: "/api/upload-avatar",
    showUploadList: false,
    onChange: handleAvatarUpload,
  };

  const handleFormChange = (changedValues) => {
    setProfileData((prev) => ({ ...prev, ...changedValues }));
  };

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<UserOutlined />}
        title="User Profile"
        subtitle="Manage your personal account settings."
      />

      <Card>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px",
            }}
          >
            <div style={{ position: "relative" }}>
              <Avatar size={120} icon={<UserOutlined />} />
              {/* {editing && (
                <Upload {...uploadProps}>
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<CameraOutlined />}
                    size="small"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                    }}
                  />
                </Upload>
              )} */}
            </div>

            <div>
              <Title level={3} style={{ margin: 0 }}>
                {user?.FirstName} {user?.LastName}
              </Title>
              {/* <Text type="secondary">Administrator</Text> */}
              {/* <br /> */}
              <Text type="secondary">{user?.UserEmail}</Text>
            </div>
          </div>

          <Form
            form={form}
            layout="vertical"
            initialValues={profileData}
            onValuesChange={handleFormChange}
            disabled={!editing}
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="firstName"
                  label="First Name"
                  rules={[
                    { required: true, message: "Please enter your first name" },
                  ]}
                >
                  <Input placeholder="Enter first name" disabled={!editing} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="lastName"
                  label="Last Name"
                  rules={[
                    { required: true, message: "Please enter your last name" },
                  ]}
                >
                  <Input placeholder="Enter last name" disabled={!editing} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input placeholder="Enter email address" disabled />
                </Form.Item>
              </Col>

              {/* <Col xs={24} md={12}>
                <Form.Item name="language" label="Language">
                  <Select
                    placeholder="Select Language"
                    showSearch
                    options={[
                      { value: "english", label: "English" },
                      { value: "spanish", label: "Spanish" },
                      { value: "french", label: "French" },
                    ]}
                  />
                </Form.Item>
              </Col> */}

              {/* <Col xs={24} md={12}>
                <Form.Item name="timezone" label="Timezone">
                  <Select
                    placeholder="Select timezone"
                    showSearch
                    disabled={autoTimezone}
                    options={[
                      { value: "UTC", label: "UTC" },
                      { value: "America/New_York", label: "New York (EST)" },
                      { value: "Europe/London", label: "London (GMT)" },
                      { value: "Asia/Karachi", label: "Karachi (PKT)" },
                    ]}
                  />
                </Form.Item>
              </Col> */}
            </Row>
            {/* <Col xs={24} md={12}>
              <Form.Item label="Automatic Timezone">
                <Switch
                  checked={autoTimezone}
                  onChange={() => setAutoTimezone((prev) => !prev)}
                  disabled={!editing}
                />
              </Form.Item>
            </Col> */}
          </Form>
        </Space>
      </Card>
      <div
        style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}
      >
        {!editing ? (
          <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
            Edit Profile
          </Button>
        ) : (
          <Space wrap>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
              Save Changes
            </Button>
          </Space>
        )}
      </div>
    </Space>
  );
};

export default UserProfile;
