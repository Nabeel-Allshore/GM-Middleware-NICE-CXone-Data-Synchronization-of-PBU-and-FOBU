import { useEffect, useMemo, useRef } from "react";
import { Button, Typography, Space } from "antd";

const { Title } = Typography;

const formatLogLine = (entry) => {
  const ts = entry.timestamp
    ? new Date(entry.timestamp).toISOString().replace("T", " ").replace("Z", "")
    : "";
  const step = entry.step ? entry.step : "";
  let msg = entry.message;
  if (typeof msg === "object") {
    msg = JSON.stringify(msg, null, 2);
  }
  return `[${ts}]${step ? " " + step : ""} - ${msg}`;
};

const TracingLog = ({ data = [], onClear }) => {
  const logText = useMemo(() => data.map(formatLogLine).join("\n"), [data]);
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logText]);

  const handleCopy = () => {
    navigator.clipboard.writeText(logText);
  };

  const handleClear = () => {
    onClear([]);
  };

  return (
    <div className="tracing-log-container">
      <div className="tracing-log-header">
        <Title level={5} className="tracing-log-title">
          Tracing Log
        </Title>
        {logText && (
          <Space>
            <Button className="copy-btn" onClick={handleCopy}>
              Copy
            </Button>
            <Button className="clear-btn" onClick={handleClear} color="danger">
              Clear
            </Button>
          </Space>
        )}
      </div>
      <pre className="tracing-log-content" ref={logRef}>
        {logText}
      </pre>
    </div>
  );
};

export default TracingLog;
