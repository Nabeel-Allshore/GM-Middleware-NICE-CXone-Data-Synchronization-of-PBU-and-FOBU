import React from "react";
import { Row, Col } from "antd";
import { Card } from "../common";

const AuthLayout = ({ children }) => {
  return (
    <div className="login-container animated-background">
      <Row
        justify="center"
        align="middle"
        style={{ minHeight: "90vh", width: "100%" }}
      >
        <Col xs={22} sm={16} md={12} lg={8} xl={6}>
          <Card className="login-card animated-card">{children}</Card>
        </Col>
      </Row>
    </div>
  );
};

export default AuthLayout;
