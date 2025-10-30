import React from "react";
import { Button, Card, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const ErrorDetails = ({ setCurrentView }) => {
  return (
    <Card>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          maxWidth: "100vw",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "#fff",
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
            zIndex: 1,
          }}
        >
          <Button
            type="link"
            onClick={() => setCurrentView("jobTable")}
            icon={<ArrowLeftOutlined />}
            style={{ padding: 0, fontSize: "1rem" }}
          >
            <span style={{ fontSize: "0.9rem", marginLeft: 5 }}>Back</span>
          </Button>
          <Title level={4} style={{ marginTop: 8 }}>
            Error Details
          </Title>
        </div>

        {/* 🔽 Scrollable Content */}
        <div
          style={{
            flexGrow: 1,
            overflow: "auto",
            padding: 24,
            background: "#f8f9fa",
          }}
        >
          <Card style={{ padding: 16 }}>
            <Paragraph>
              <strong>Endpoint:</strong> /teams?q=12345
            </Paragraph>
            <Paragraph>
              <strong>Method:</strong> POST
            </Paragraph>
            <Paragraph>
              <strong>HTTP Status Code:</strong> 409
            </Paragraph>
            <Paragraph>
              <strong>HTTP Status Description:</strong> Invalid Permissions
            </Paragraph>

            <Title level={5}>Request:</Title>
            <pre
              style={{
                background: "#f5f5f5",
                padding: "12px",
                borderRadius: "6px",
                overflowX: "auto",
              }}
            >
              {`{
  "teams": [
    {
      "teamName": "string",
      "isActive": true
    }
  ]
}`}
            </pre>

            <Title level={5} style={{ marginTop: 24 }}>
              Response:
            </Title>
            <pre
              style={{
                background: "#f5f5f5",
                padding: "12px",
                borderRadius: "6px",
                overflowX: "auto",
              }}
            >
              {`{
  "errorCount": 0,
  "results": [
    {
      "result": "string",
      "error": "string",
      "error_description": "string"
    }
  ]
}`}
            </pre>
          </Card>
        </div>
      </div>
    </Card>
  );
};

export default ErrorDetails;
