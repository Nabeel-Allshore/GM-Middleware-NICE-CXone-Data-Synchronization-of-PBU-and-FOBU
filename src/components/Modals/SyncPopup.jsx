import React, { useEffect, useState, useCallback } from "react";
import {
  Modal,
  Button,
  Checkbox,
  Progress,
  Alert,
  Row,
  Col,
  Typography,
  Space,
  Select,
} from "antd";
import TracingLog from "../tracingLog/TracingLog"; // Assuming it's compatible or also converted
import { steps } from "../../utils/sync";
import { useTeam } from "../../hooks/useTeam";
import { toast } from "react-toastify";

const { Text } = Typography;

const SyncPopup = ({
  show,
  onClose,
  messages,
  handleSocketMessage,
  handleLogClear,
  isSyncCompleted,
  setIsSyncCompleted
}) => {
  const [selectedSteps, setSelectedSteps] = useState([]);
  const [team, setTeam] = useState([]);
  const [currentStep, setCurrentStep] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadCompleted, setDownloadCompleted] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // const { data: teams, fetchJobs, loading } = useTeam();

  // Handle team selection change - simplified without API calls
  // const handleTeamChange = useCallback((selectedTeamIds) => {
  //   setTeam(selectedTeamIds);
  // }, []);

  useEffect(() => {
    if (show) {
      setSelectedSteps([]);
      setCurrentStep(null);
      setDownloadProgress(0);
      setDownloadCompleted(false);
      setError(null);
      setSuccessMessage(null);
      // fetchJobs();
    }
  }, [show]);

  const handleCheck = (checkedValues) => {
    setSelectedSteps(checkedValues);
  };

  const handleDownload = () => {
    if (!messages || messages.length === 0) {
      return;
    }

    const csvRows = [
      ["Timestamp", "Step", "Message"],
      ...messages.map((entry) => [
        entry.timestamp
          ? new Date(entry.timestamp)
              .toISOString()
              .replace("T", " ")
              .replace("Z", "")
          : "",
        entry.step || "",
        typeof entry.message === "object"
          ? JSON.stringify(entry.message, null, 2)
          : entry.message,
      ]),
    ];

    const csvContent = csvRows
      .map((row) =>
        row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(",")
      )
      .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "sync_report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleDownloadProgress = async () => {
    setDownloadCompleted(false);
    setDownloadProgress(0);
    setError(null);
    setSuccessMessage(null);

    let completedSteps = 0;
    const totalSteps = selectedSteps.length;
    console.log("🚀 ~ handleDownloadProgress ~ totalSteps:", selectedSteps)

    for (const stepLabel of selectedSteps) {
      try {
        setCurrentStep(`Syncing: ${stepLabel}`);
        const stepStart = Math.round((completedSteps / totalSteps) * 100);
        const stepEnd = Math.round(((completedSteps + 1) / totalSteps) * 100);
        let currentProgress = stepStart;
        const selectedStep = steps.find((s) => s.label === stepLabel);
        handleSocketMessage(selectedStep?.key, selectedStep?.id, {
          teamIds: team,
        });

        while (currentProgress < stepEnd - 5) {
          currentProgress += 1;
          if (currentProgress > 90) break;
          setDownloadProgress(currentProgress);
          await sleep(200);
        }


        while (currentProgress < stepEnd) {
          currentProgress += 1;
          if (currentProgress > 90) break;
          setDownloadProgress(currentProgress);
          await sleep(200);
        }

        completedSteps++;
      } catch (err) {
        setError(`❌ Step "${stepLabel}" failed: ${err.message}`);
        setCurrentStep(null);
        return;
      }
    }
  };

  useEffect(() => {
    if (isSyncCompleted) {
        setDownloadProgress(100);
        setTimeout(() => {
          setCurrentStep(null);
          setDownloadCompleted(true);
          setSuccessMessage("✅ All Selected steps Synced Successfully!");
          setIsSyncCompleted(false)
        }, 500);
    }
  }, [isSyncCompleted, downloadProgress]);

  useEffect(() => {
    const lastStep = selectedSteps?.[selectedSteps?.length - 1];

    // we'll trigger all-steps completion from socket listener event
    if(lastStep === 'all-steps'){
      return
    }

    if (isSyncCompleted && currentStep?.includes(lastStep) && show)
      toast.success(`All Selected steps Synced Successfully!`, {
        position: "bottom-right",
        toastId: "SyncCompleted", // avoid possible duplicate
        autoClose: 10000, // 10 sec
      });
  }, [isSyncCompleted, currentStep, selectedSteps]);

  return (
    <Modal
      open={show}
      onCancel={onClose}
      title="🔄 Manual Synchronization"
      width={900}
      footer={[
        <Space wrap>
          <Button key="close" onClick={onClose}>
            Close
          </Button>
          <Button
            key="download"
            onClick={handleDownload}
            type="primary"
            disabled={!downloadCompleted}
          >
            📥 Download CSV
          </Button>
          <Button
            key="run"
            type="primary"
            onClick={handleDownloadProgress}
            disabled={selectedSteps.length === 0 || currentStep !== null}
          >
            🔄 Run Sync Job
          </Button>
        </Space>,
      ]}
    >
      <Row gutter={16}>
        {/* ✅ Left Side - Step Selection */}
        <Col xs={24} md={12}>
          {/* <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Select Team to Sync:
          </label>
          <Select
            mode="multiple"
            allowClear
            style={{ width: "100%", marginBottom: 12 }}
            placeholder="Select teams"
            value={team}
            loading={loading}
            disabled={loading}
            onChange={handleTeamChange}
            options={teams?.data?.map((team) => ({
              label: team.name,
              value: team.teamId,
            }))}
          /> */}
          {/* {loading && (
            <div style={{ marginTop: 8, fontSize: "12px", color: "#1890ff" }}>
              Loading teams...
            </div>
          )} */}
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Select Steps to Sync:
          </label>

          <Checkbox
            indeterminate={
              selectedSteps.length > 0 && selectedSteps.length < steps.length
            }
            checked={selectedSteps.length === steps.length}
            onChange={(e) => {
              setSelectedSteps(
                e.target.checked ? steps.map((s) => s.label) : []
              );
            }}
          >
            Check All
          </Checkbox>
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column", marginTop: 12 }}
            value={selectedSteps}
            onChange={handleCheck}
          >
            {steps.map((step) => (
              <Checkbox key={step.label} value={step.label}>
                {step.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Col>

        {/* ✅ Right Side - Logs */}
        <Col xs={24} md={12}>
          <TracingLog data={messages} onClear={handleLogClear} />
        </Col>
      </Row>

      {/* ✅ Sync Progress */}
      {currentStep && currentStep.includes("Syncing") && (
        <div style={{ marginTop: 24 }}>
          <Text strong>{currentStep}</Text>
          <Progress percent={downloadProgress} status="active" />
        </div>
      )}

      {/* ✅ Success */}
      {successMessage && (
        <Alert
          message={successMessage}
          type="success"
          showIcon
          style={{ marginTop: 16 }}
        />
      )}

      {/* ✅ Error */}
      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          style={{ marginTop: 16 }}
        />
      )}
    </Modal>
  );
};

export default SyncPopup;
