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
  Spin,
} from "antd";
import { FaRedo, FaSearch } from "react-icons/fa";
import { steps } from "../../utils/sync";
import PageHeader from "../../components/PageHeader";
import useSyncLogs from "../../hooks/useSyncLogs";
import { FileTextOutlined } from "@ant-design/icons";
import { useLocation } from "react-router-dom";

const { Text } = Typography;

const SyncLogs = () => {
  const location = useLocation();
  const jobId = location.state?.jobId;

  // State to track which messages are expanded
  const [expandedMessages, setExpandedMessages] = useState(new Set());

  const {
    logs,
    loading,
    error,
    searchQuery,
    stepStatus,
    currentPage,
    limit,
    totalLogs,
    totalPages,
    paginationInfo,
    updateSearchQuery,
    updateStepStatus,
    clearSearch,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    changePageSize,
    refreshLogs,
  } = useSyncLogs({
    defaultSearch: jobId ? String(jobId) : "",
  });

  // Local search state for debounce
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  // Debounce search input to avoid too many updates
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearchQuery !== searchQuery) {
        updateSearchQuery(localSearchQuery);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearchQuery, searchQuery, updateSearchQuery]);

  // Sync local search input if cleared externally
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  // Clear search handler
  const handleClearSearch = useCallback(() => {
    setLocalSearchQuery("");
    clearSearch();
  }, [clearSearch]);

  // Toggle message expansion
  const toggleMessageExpansion = useCallback((syncId) => {
    setExpandedMessages((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(syncId)) {
        newSet.delete(syncId);
      } else {
        newSet.add(syncId);
      }
      return newSet;
    });
  }, []);

  // Columns definition for AntD Table
  const columns = [
    {
      title: "Sync ID",
      dataIndex: "SyncId",
      key: "SyncId",
      width: 120,
    },
    {
      title: "Step",
      key: "step",
      render: (_, record) => (
        <>
          {record.SycStep?.StepName || "N/A"}
          <br />
          <Text type="secondary">{record.StepStatus || ""}</Text>
          <br />
          <Text type="secondary">
            {record.SycJobHistory?.SycJob?.JobName || ""}
          </Text>
        </>
      ),
    },
    {
      title: "Message",
      dataIndex: "Message",
      key: "Message",
      render: (text, record) => {
        if (!text) return "N/A";

        const isExpanded = expandedMessages.has(record.SyncId);
        const isLongMessage = text.length > 100;

        return (
          <div>
            <div style={{ marginBottom: isLongMessage ? 8 : 0 }}>
              {isExpanded
                ? text
                : isLongMessage
                ? `${text.slice(0, 100)}...`
                : text}
            </div>
            {isLongMessage && (
              <Button
                type="link"
                size="small"
                onClick={() => toggleMessageExpansion(record.SyncId)}
                style={{ padding: 0, height: "auto", fontSize: "12px" }}
              >
                {isExpanded ? "See less" : "See more"}
              </Button>
            )}
          </div>
        );
      },
      ellipsis: false,
    },
    {
      title: "Timestamp",
      dataIndex: "Timestamp",
      key: "Timestamp",
      render: (t) => <Text>{new Date(t).toLocaleString()}</Text>,
      width: 180,
    },
    {
      title: "Retry Count",
      dataIndex: "RetryCount",
      key: "RetryCount",
      render: (count) => (
        <Badge
          status={count > 0 ? "warning" : "default"}
          text={String(count)}
        />
      ),
      width: 120,
    },
  ];

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <PageHeader
        icon={<FileTextOutlined />}
        title="Synchronization Logs"
        subtitle="View logs of recent synchronization processes."
      />

      <Card>
        {/* Search and Filters */}
        <Row
          gutter={[16, 16]}
          justify="space-between"
          align="middle"
          style={{ marginBottom: 16 }}
        >
          <Col xs={24} md={12}>
            <Input
              prefix={<FaSearch />}
              placeholder="Search by message..."
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              allowClear
              onClear={handleClearSearch}
              disabled={loading}
              suffix={
                localSearchQuery !== searchQuery && localSearchQuery ? (
                  <Spin size="small" />
                ) : null
              }
            />
          </Col>

          <Col xs={24} md={8}>
            <Select
              placeholder="Filter by step"
              allowClear
              value={stepStatus || undefined}
              onChange={updateStepStatus}
              style={{ width: "100%" }}
              disabled={loading}
            >
              {steps.map((s) => (
                <Select.Option key={s.key} value={s.key}>
                  {s.label}
                </Select.Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} md={4}>
            <Button
              type="primary"
              icon={<FaRedo />}
              onClick={refreshLogs}
              loading={loading}
              block
            >
              Reload Logs
            </Button>
          </Col>
        </Row>

        {/* Error Message */}
        {error && (
          <div style={{ marginBottom: 16, color: "red" }}>
            Error loading logs: {error}
          </div>
        )}

        {/* Pagination Info */}
        <Text type="secondary" style={{ marginBottom: 8, display: "block" }}>
          Showing {paginationInfo.startItem} to {paginationInfo.endItem} of{" "}
          {totalLogs} logs
          {searchQuery && ` (filtered by "${searchQuery}")`}
          {stepStatus && ` (status: ${stepStatus})`}
          {localSearchQuery !== searchQuery && localSearchQuery && (
            <small style={{ marginLeft: 10, color: "#1890ff" }}>
              Searching for "{localSearchQuery}"...
            </small>
          )}
        </Text>

        {/* Logs Table */}
        <Table
          columns={columns}
          dataSource={logs}
          loading={loading}
          rowKey={(record) => record.SyncId + record.Timestamp}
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
        />
      </Card>
    </Space>
  );
};

export default SyncLogs;
