import React, { useEffect } from "react";
import { Card, Typography, Divider, Space } from "antd";
import { FaCalendarAlt, FaLock } from "react-icons/fa";
import SyncJobSchedulerForm from "../syncJobShedular/SyncJobSchedulerForm";
import PageHeader from "../../components/PageHeader";
import {  ClockCircleOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const SyncJobSchedulerPage = () => {
  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<ClockCircleOutlined />}
        title="Synchronization Job Scheduler"
        subtitle="Manage and schedule synchronization jobs"
      />
      <SyncJobSchedulerForm />
    </Space>
  );
};

export default SyncJobSchedulerPage;
