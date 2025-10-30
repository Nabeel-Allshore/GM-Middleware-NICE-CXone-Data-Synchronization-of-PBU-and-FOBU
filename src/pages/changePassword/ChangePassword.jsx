import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Typography,
  Space,
  Divider,
  Card,
} from "antd";
import { FaLock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useUser } from "../../hooks/useUser";
import PageHeader from "../../components/PageHeader";

const { Title, Text } = Typography;

const ChangePassword = () => {
  const { updatePassword } = useUser();
  const user = useSelector((state) => state.user?.user);

  const [form] = Form.useForm();
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [validations, setValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  const validatePassword = (password) => {
    setValidations({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));

    if (name === "newPassword") {
      validatePassword(value);
    }
  };

  const handleSubmit = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (
      !validations.length ||
      !validations.uppercase ||
      !validations.lowercase ||
      !validations.number ||
      !validations.specialChar
    ) {
      toast.error("Password does not meet all requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    const payload = {
      currentPassword,
      newPassword,
    };
    await updatePassword(payload, user?.UserId);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setValidations({
      length: false,
      uppercase: false,
      lowercase: false,
      number: false,
      specialChar: false,
    });

    form.resetFields();
  };

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<FaLock />}
        title="Change Password"
        subtitle="Ensure your account is using a strong password."
      />

      <Card>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Current Password"
                name="currentPassword"
                rules={[
                  {
                    required: true,
                    message: "Please enter your current password",
                  },
                ]}
              >
                <Input.Password
                  placeholder="Enter current password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item
                label="New Password"
                name="newPassword"
                rules={[
                  { required: true, message: "Please enter a new password" },
                ]}
              >
                <Input.Password
                  placeholder="Enter new password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item
                label="Confirm New Password"
                name="confirmPassword"
                dependencies={["newPassword"]}
                rules={[
                  { required: true, message: "Please confirm your password" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("Passwords do not match!")
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  placeholder="Confirm new password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handleChange}
                />
              </Form.Item>

              {/* ✅ Password Rules */}
              <Title level={5} style={{ marginTop: 24 }}>
                Password Requirements
              </Title>
              <ul style={{ listStyle: "none", paddingLeft: 0, fontSize: 13 }}>
                <li style={{ color: validations.length ? "green" : "red" }}>
                  {validations.length ? <FaCheckCircle /> : <FaTimesCircle />}{" "}
                  At least 8 characters
                </li>
                <li style={{ color: validations.uppercase ? "green" : "red" }}>
                  {validations.uppercase ? (
                    <FaCheckCircle />
                  ) : (
                    <FaTimesCircle />
                  )}{" "}
                  One uppercase letter
                </li>
                <li style={{ color: validations.lowercase ? "green" : "red" }}>
                  {validations.lowercase ? (
                    <FaCheckCircle />
                  ) : (
                    <FaTimesCircle />
                  )}{" "}
                  One lowercase letter
                </li>
                <li style={{ color: validations.number ? "green" : "red" }}>
                  {validations.number ? <FaCheckCircle /> : <FaTimesCircle />}{" "}
                  One number
                </li>
                <li
                  style={{ color: validations.specialChar ? "green" : "red" }}
                >
                  {validations.specialChar ? (
                    <FaCheckCircle />
                  ) : (
                    <FaTimesCircle />
                  )}{" "}
                  One special character (!@#$%^&*)
                </li>
              </ul>
            </Col>
          </Row>

          <Divider />

          {/* ✅ Buttons */}
          <Row justify="end">
            <Space>
              <Button htmlType="button" onClick={() => form.resetFields()}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Update Password
              </Button>
            </Space>
          </Row>
        </Form>
      </Card>
    </Space>
  );
};

export default ChangePassword;
