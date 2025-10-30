import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  Typography,
  Space,
  Button,
  Table,
  Badge,
  Input,
  Select,
  Row,
  Col,
  Pagination,
  Spin,
  Alert,
} from "antd";
import {
  HistoryOutlined,
  SyncOutlined,
  SearchOutlined,
  ReloadOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import { steps } from "../../utils/sync";
import PageHeader from "../../components/PageHeader";
import useSyncHistoryLogs from "../../hooks/useSyncHistoryLogs";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../config";

import moment from 'moment'

const { Title, Text } = Typography;
const { Option } = Select;

const statusIconMap = {
  completed: { icon: <CheckCircleOutlined />, color: "green", text: "Completed" },
  "in progress": { icon: <PlayCircleOutlined />, color: "blue", text: "In Progress" },
  pending: { icon: <ClockCircleOutlined />, color: "orange", text: "Pending" },
  failed: { icon: <CloseCircleOutlined />, color: "red", text: "Failed" },
  scheduled: { icon: <ClockCircleOutlined />, color: "cyan", text: "Scheduled" },
};

const JobHistory = ({ onNavigate }) => {
  const navigate = useNavigate();

  const {
    logs,
    loading,
    error,
    searchQuery,
    stepStatus,
    currentPage,
    limit,
    totalLogs,
    paginationInfo,
    updateSearchQuery,
    updateStepStatus,
    clearSearch,
    goToPage,
    changePageSize,
    refreshLogs,
  } = useSyncHistoryLogs();

  // Local state for search input with debounce
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Debounce search input changes (500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== searchQuery) {
        updateSearchQuery(localSearch);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch, searchQuery, updateSearchQuery]);

  
  // Sync local input when searchQuery externally changes (clear, reset)
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Clear search input and reset searchQuery in hook
  const handleClearSearch = useCallback(() => {
    setLocalSearch("");
    clearSearch();
  }, [clearSearch]);

  // Render status badge with icon and color
  const renderStatus = (status) => {
    const key = status?.toLowerCase();
    const st = statusIconMap[key];
    if (st) {
      return (
        <Badge
          color={st.color}
          style={{ display: "flex", alignItems: "center", gap: 4 }}
          text={
            <span>
              {st.icon} {st.text}
            </span>
          }
        />
      );
    }
    return (
      <Badge
        color="default"
        style={{ display: "flex", alignItems: "center", gap: 4 }}
        text={
          <>
            <ExclamationCircleOutlined /> {status || "Unknown"}
          </>
        }
      />
    );
  };

  // Format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  // Navigate to detailed logs
  const navigateToLogs = (jobHistoryId) => {
    navigate(ROUTES.PRIVATE.SYNC_LOGS, {
      state: { jobId: jobHistoryId },
    });
  };

  const columns = [
    {
      title: "History ID",
      dataIndex: "JobHistoryId",
      key: "JobHistoryId",
      render: (id) => (
        <Badge count={`#${id}`} style={{ backgroundColor: "#d9d9d9" }} />
      ),
      width: 110,
    },
    {
      title: "Job Info",
      key: "jobInfo",
      render: (_, record) => (
        <div>
          <strong>Job #{record.JobId}</strong>
          <br />
          <small style={{ color: "#6c757d" }}>
            {record.SycJob?.JobName || "N/A"}
          </small>
          <br />
          <small style={{ color: "#1890ff" }}>
            Max Retries: {record.SycJob?.MaxRetries || 0}
          </small>
        </div>
      ),
      width: 180,
    },
    {
      title: "Job Status",
      dataIndex: "JobStatus",
      key: "JobStatus",
      render: (status) => renderStatus(status),
      width: 160,
    },
    {
      title: "Schedule Info",
      key: "scheduleInfo",
      render: (_, record) => {
        const datetimeString = `${record.SycJob?.SycSchedul?.startDate} ${record.SycJob?.SycSchedul?.startTime} Z`;
        const momentDate = moment(datetimeString, "YYYY-MM-DD HH:mm:ss Z");
        return (
          <div>
            <strong>
              {record.SycJob?.SycSchedule?.ScheduledName || "N/A"}
            </strong>
            <br />
            <small style={{ color: "#6c757d" }}>
              {record.SycJob?.SycSchedule?.ExecutionType} -{" "}
              {record.SycJob?.SycSchedule?.recurs}
            </small>
            <br />
            <small style={{ color: "#52c41a" }}>
              Start: {momentDate.format("MM/DD/YYYY")}
            </small>
          </div>
        );
      },
      width: 220,
    },
    {
      title: "Job Time",
      key: "jobTime",
      render: (_, record) => (
        <>
          <small>{formatDate(record.JobTime)}</small>
          <br />
          <small style={{ color: "#6c757d" }}>
            Created: {formatDate(record.CreatedDate)}
          </small>
        </>
      ),
      width: 180,
    },
    {
      title: "Retry Count",
      key: "RetryCount",
      render: (_, record) => {
        const retryCount = record.SycJob?.RetryCount || 0;
        return (
          <Badge
            count={retryCount}
            style={{ backgroundColor: retryCount > 0 ? "#faad14" : "#6c757d" }}
          />
        );
      },
      width: 110,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          type="primary"
          ghost
          icon={<SyncOutlined />}
          size="small"
          onClick={() => navigateToLogs(record.JobHistoryId)}
        >
          View Logs
        </Button>
      ),
      width: 120,
    },
  ];

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <PageHeader
        icon={<HistoryOutlined />}
        title="History Logs"
        subtitle="View logs of recent job history processes."
      />

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          {/* Filters */}
          <Row gutter={[16, 16]} justify="space-between" align="middle">
            <Col xs={24} md={12}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search by job name or schedule name..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                suffix={
                  localSearch && localSearch !== searchQuery ? <Spin size="small" /> : null
                }
                onClear={handleClearSearch}
              />
            </Col>
            <Col xs={24} md={12}>
              <Space style={{ width: "100%" }} wrap>
                <Select
                  placeholder="Filter by step"
                  allowClear
                  value={stepStatus || undefined}
                  onChange={updateStepStatus}
                  style={{ minWidth: 180, flexGrow: 1 }}
                >
                  <Option value="">All</Option>
                  <Option value="In Progress">In Progress</Option>
                  <Option value="Completed">Completed</Option>
                  <Option value="Failed">Failed</Option>
                </Select>

                <Button
                  type="primary"
                  icon={<ReloadOutlined />}
                  onClick={refreshLogs}
                  loading={loading}
                >
                  Reload Logs
                </Button>
              </Space>
            </Col>
          </Row>

          {/* Results summary */}
          <Text type="secondary" style={{ marginBottom: 8 }}>
            Showing {paginationInfo.startItem} to {paginationInfo.endItem} of {totalLogs} logs
            {searchQuery && ` (filtered by "${searchQuery}")`}
            {stepStatus && ` (status: ${stepStatus})`}
            {localSearch !== searchQuery && localSearch && (
              <Text type="warning" style={{ display: "block" }}>
                <ClockCircleOutlined /> Searching for "{localSearch}"...
              </Text>
            )}
          </Text>

          {/* Error message */}
          {error && <Alert message={`Error loading logs: ${error}`} type="error" showIcon />}

          {/* Table with logs */}
          <Table
            columns={columns}
            dataSource={logs}
            rowKey={(record) => `${record.JobHistoryId}-${record.JobTime}`}
            loading={loading}
            pagination={{
            current: currentPage,
            pageSize: limit,
            total: totalLogs,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50", "100"],
            onChange: (page, pageSize) => {
              if (pageSize !== limit) {
                changePageSize(pageSize);
              } else {
                goToPage(page);
              }
            },
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} logs`,
          }}
            scroll={{ x: "max-content" }}
            locale={{
              emptyText:
                searchQuery || stepStatus
                  ? "No job history found matching your search criteria."
                  : "No job history available.",
            }}
            size="middle"
          />
        </Space>
      </Card>
    </Space>
  );
};

export default JobHistory;
