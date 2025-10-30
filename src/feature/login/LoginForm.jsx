import React, { useState } from "react";
import {
  UserOutlined,
  LockOutlined,
  LoginOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Row, Col, Space, Button as AntButton } from "antd";
import { Link as RouterLink } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { useAuth as useAuthApi } from "../../hooks/useAuth";
import {
  Button,
  Input,
  FormItem,
  Typography,
  Checkbox,
} from "../../components/common";
import { AuthLayout, AuthCard } from "../../components/auth";
import useSSOAuth from "../../service/useSSOAuth";

const { Title, Text } = Typography;

// Validation schema using Yup
const validationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Please input your email!"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters!")
    .required("Please input your password!"),
});

const LoginForm = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const {handleLogin} = useSSOAuth();
  const { login: contextLogin } = useAuthContext();
  const { login, loading, success } = useAuthApi();

  const handleSubmit = async (values) => {
    const result = await login(values);

    if (result.success) {
      contextLogin(result.user, result.accessToken, result.refreshToken);
    }
  };

  const AzureButton = ({ children, ...props }) => (
    <AntButton
      type="default"
      block
      className="azure-login-button"
      style={{
        borderColor: "#0078d4",
        color: "#0078d4",
        backgroundColor: "white",
        height: "45px",
        fontSize: "14px",
        fontWeight: "500",
      }}
      onClick={handleLogin}
      {...props}
    >
      {children}
    </AntButton>
  );

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back"
        subtitle="Sign in to your account"
        copyrightAnimationDelay="0.7s"
      >
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit: formikSubmit,
          }) => (
            <Form className="animated-form" style={{ width: "100%" }}>
              <FormItem
                label="Email"
                error={touched.email && errors.email}
                className="form-item-animated"
                animationDelay="0.2s"
              >
                <Input
                  name="email"
                  prefix={<UserOutlined />}
                  placeholder="Enter your email"
                  type="email"
                  animated={true}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && errors.email}
                />
              </FormItem>

              <FormItem
                label="Password"
                error={touched.password && errors.password}
                className="form-item-animated"
                animationDelay="0.3s"
              >
                <Input
                  name="password"
                  type="password"
                  prefix={<LockOutlined />}
                  placeholder="Enter your password"
                  animated={true}
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && errors.password}
                />
              </FormItem>

              <Row
                justify="space-between"
                align="middle"
                className="form-item-animated"
                style={{ animationDelay: "0.4s" }}
              >
                <Col>
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  >
                    Remember me
                  </Checkbox>
                </Col>
                <Col>
                  <RouterLink
                    to="/forgot-password"
                    style={{ color: "#1890ff", textDecoration: "none" }}
                    onMouseEnter={(e) =>
                      (e.target.style.textDecoration = "underline")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.textDecoration = "none")
                    }
                  >
                    Forgot password?
                  </RouterLink>
                </Col>
              </Row>

              <FormItem
                className="form-item-animated"
                animationDelay="0.5s"
                style={{ marginTop: "24px" }}
              >
                <Button
                  variant="primary"
                  htmlType="submit"
                  loading={loading}
                  icon={success ? <CheckCircleOutlined /> : <LoginOutlined />}
                  block
                  onClick={formikSubmit}
                  className={`submit-btn${success ? " success" : ""}`}
                >
                  {loading ? "Signing In..." : success ? "Success!" : "Sign In"}
                </Button>
              </FormItem>

              <FormItem
                className="form-item-animated"
                animationDelay="0.6s"
                style={{ marginTop: "16px" }}
              >
                <AzureButton>Login with Microsoft Azure</AzureButton>
              </FormItem>
            </Form>
          )}
        </Formik>
      </AuthCard>
    </AuthLayout>
  );
};

export default LoginForm;
