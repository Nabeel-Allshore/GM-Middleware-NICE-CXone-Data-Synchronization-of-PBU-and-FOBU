import React, { useState } from "react";
import {
  Table,
  Input,
  Button,
  Spin,
  Row,
  Col,
  Tag,
  Pagination,
  Card,
  Typography,
} from "antd";
import { useSync } from "../../hooks/useSync";
import { DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import moment from "moment";

const { Title } = Typography;

const JobTable = () => {
  const { data, loading, disableJob } = useSync();
  const [filterJobType, setFilterJobType] = useState("");
  const [filterJobStart, setFilterJobStart] = useState("");
  const navigate = useNavigate();

  const filteredJobs = data.filter(
    (job) =>
      (filterJobType === "" || job.ExecutionType.toLowerCase().includes(filterJobType.toLocaleLowerCase())) &&
      (filterJobStart === "" || job.ScheduledName.toLowerCase().includes(filterJobStart.toLowerCase()))
  );

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredJobs.length);
  const displayedJobs = filteredJobs.slice(startIndex, endIndex);

  const handleDelete =async (jobId) => {
    await disableJob(jobId);
  };

  const columns = [
    {
      title: "Scheduled Name",
      dataIndex: "ScheduledName",
      key: "ScheduledName",
    },
    {
      title: "Execution Type",
      dataIndex: "ExecutionType",
      key: "ExecutionType",
    },
    {
      title: "Job Start",
      key: "startDateTime",
      render: (_, job) => {
        const datetimeString = `${job.startDate} ${job.startTime} Z`;
        const momentDate = moment(datetimeString, "YYYY-MM-DD HH:mm:ss Z");
        return momentDate.format("MM/DD/YYYY, h:mm:ss A");
      }
    },
    {
      title: "Job End",
      key: "endDateTime",
      render: (_, job) => {
         const datetimeString = `${job.endDate} ${job.endTime} Z`;
         const momentDate = moment(datetimeString, "YYYY-MM-DD HH:mm:ss Z");
         return momentDate.format("MM/DD/YYYY, h:mm:ss A");
      }
    },
    // {
    //   title: "Daily Interval",
    //   dataIndex: "dailyInterval",
    //   key: "dailyInterval",
    // },
    {
      title: "End Occurrences",
      dataIndex: "endOccurrences",
      key: "endOccurrences",
    },
    {
      title: "End Type",
      dataIndex: "endType",
      key: "endType",
    },
    {
      title: "Recurs",
      dataIndex: "recurs",
      key: "recurs",
    },
    {
      title: "Week Days",
      dataIndex: "weeklyDays",
      key: "weeklyDays",
      render: (days) =>
        days.map((day, idx) => (
          <Tag color="green" key={idx}>
            {day}
          </Tag>
        )),
    },
    // {
    //   title: "Weekly Interval",
    //   dataIndex: "weeklyInterval",
    //   key: "weeklyInterval",
    // },
    {
      title: "Action",
      key: "action",
      render: (_, job) => (
        <>
          <Button
            type="primary"
            icon={<EyeOutlined />}
            onClick={() => {
              navigate(`/job-history?jobId=${encodeURIComponent(job.SycJob?.[0].JobId)}`);
            }}
            
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(job.ScheduledId)}
            style={{ marginLeft: 8 }}
          />
        </>
      ),
    },
  ];

  return (
    <Card bordered>
      <Title level={4}>Job List</Title>

      {/* ✅ Filters */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Filter by Job Type"
            value={filterJobType}
            onChange={(e) => setFilterJobType(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Filter by Job Name"
            value={filterJobStart}
            onChange={(e) => setFilterJobStart(e.target.value)}
            allowClear
          />
        </Col>
      </Row>

      {/* ✅ Table */}
      <Table
        columns={columns}
        dataSource={displayedJobs}
        rowKey="id"
        pagination={false}
        loading={loading}
        bordered
        size="middle"
        scroll={{ x: "max-content" }}
      />

      {/* ✅ Pagination */}
      <Row justify="center" style={{ marginTop: 16 }}>
        <Pagination
          current={currentPage}
          pageSize={itemsPerPage}
          total={filteredJobs.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </Row>

      {/* ✅ Loader (redundant since AntD Table already shows loader) */}
      {loading && (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <Spin size="large" />
        </div>
      )}
    </Card>
  );
};

export default JobTable;
