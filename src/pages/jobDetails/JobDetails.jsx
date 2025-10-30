import React, { useState } from "react";
import { Table, Button, Pagination, Card, Typography, Row, Col } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

const JobDetails = ({ setCurrentView, selectedJob }) => {
  const jobSteps = selectedJob?.SycJob || [];
  const navigate = useNavigate();
  // 🔹 Pagination Setup
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(jobSteps.length / itemsPerPage);

  // 🔹 Paginated Data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, jobSteps.length);
  const displayedSteps = jobSteps.slice(startIndex, endIndex);

  // 🔹 Table columns
  const columns = [
    {
      title: "Job Name",
      dataIndex: "JobName",
      key: "JobName",
    },
    {
      title: "Job Status",
      dataIndex: "JobStatus",
      key: "JobStatus",
    },
    {
      title: "Completed Date",
      dataIndex: "CompletedDate",
      key: "CompletedDate",
    },
    {
      title: "Last Run Date",
      dataIndex: "LastRunDate",
      key: "LastRunDate",
    },
    {
      title: "Max Retries",
      dataIndex: "MaxRetries",
      key: "MaxRetries",
    },
    {
      title: "Retry Count",
      dataIndex: "RetryCount",
      key: "RetryCount",
    },
    {
      title: "Started Date",
      dataIndex: "StartedDate",
      key: "StartedDate",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          type="primary"
          size="small"
          onClick={() => {
            navigate(`/job-history?jobId=${encodeURIComponent(record.JobId)}`);
          }}
        >
          View Logs
        </Button>
      ),
    }
  ];

  return (
    <Card bordered>
      {/* 🔙 Back Button */}
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => setCurrentView("jobTable")}
        style={{ paddingLeft: 0 }}
      >
        Back
      </Button>

      <Title level={4}>Job Details</Title>

      {/* 🔹 Table */}
      <Table
        columns={columns}
        dataSource={displayedSteps}
        rowKey={(record, index) => index}
        pagination={false}
        bordered
        size="middle"
        scroll={{ x: "max-content" }}
      />

      {/* 🔹 Pagination */}
      {totalPages > 1 && (
        <Row justify="center" style={{ marginTop: 16 }}>
          <Pagination
            current={currentPage}
            pageSize={itemsPerPage}
            total={jobSteps.length}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
          />
        </Row>
      )}
    </Card>
  );
};

export default JobDetails;
