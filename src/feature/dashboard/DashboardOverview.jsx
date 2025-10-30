import React, { useEffect, useState } from "react";
import { Typography, Space, Row, Col, Button, Grid } from "antd";
import JobTable from "../../pages/jobTable/JobTable";
import JobDetails from "../../pages/jobDetails/JobDetails";
import ErrorDetails from "../../pages/errorDetails/ErrorDetails";
import SyncPopup from "../../components/Modals/SyncPopup";
import PageHeader from "../../components/PageHeader";
import { SyncOutlined } from "@ant-design/icons";
import { useSocketIO } from "../../hooks/useSocket.io";

const { useBreakpoint } = Grid;

const DashboardOverview = () => {
  const [currentView, setCurrentView] = useState("jobTable");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const screens = useBreakpoint();

  const {
    messages,
    handleSocketMessage,
    handleLogClear,
    isSyncCompleted,
    setIsSyncCompleted
  } = useSocketIO({});

  const handleChangeCurrentView = (seletedJob) => {
    setSelectedJob(seletedJob);
    setCurrentView("jobDetails");
  };

  const handleOpenPopup = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<SyncOutlined />}
        title="Synchronization Dashboard"
        subtitle="Monitor and manage all synchronization activities in real time"
      />

      {/* Views */}
      {currentView === "jobTable" && (
        <JobTable onJobSelect={handleChangeCurrentView} />
      )}
      {currentView === "errorDetails" && (
        <ErrorDetails setCurrentView={setCurrentView} />
      )}

      {/* Modal */}
      <SyncPopup
        show={showPopup}
        onClose={handleClosePopup}
        messages={messages}
        handleSocketMessage={handleSocketMessage}
        handleLogClear={handleLogClear}
        isSyncCompleted={isSyncCompleted}
        setIsSyncCompleted={setIsSyncCompleted}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: 20,
        }}
      >
        <Button
          type="primary"
          onClick={handleOpenPopup}
          icon="🔄"
          block={screens.xs}
        >
          Manual Run Sync
        </Button>
      </div>
    </Space>
  );
};

export default DashboardOverview;
