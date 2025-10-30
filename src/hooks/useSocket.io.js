import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { API_CONFIG } from "../config";
import { toast } from "react-toastify";

const SOCKET_URL = API_CONFIG.SOCKET_BASE_URL || "http://localhost:3001/sync";

export function useSocketIO({ onSyncUpdate, onConnect } = {}) {
  const [messages, setMessages] = useState([]);
  const [isSyncCompleted, setIsSyncCompleted] = useState(false);
  const socketRef = useRef(null);

  const addLocalMessage = (message) => {
    setMessages((prev) => [
      ...prev,
      { step: "", message, timestamp: new Date().toISOString() },
    ]);
  };

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);

    socketRef.current.on("connect", () => {
      addLocalMessage("Connected to server");
      if (onConnect) onConnect();
    });

    socketRef.current.on("sync_update", (data) => {
      if (data.type === "all_steps_sync_complete") {
        toast.success(`All Selected steps Synced Successfully!`, {
          position: "bottom-right",
          toastId: "SyncCompleted", // avoid duplicate
          autoClose: 10000, // 10 sec
        });
        return
      }
      setMessages((prev) => [...prev, data]);
      if (onSyncUpdate) onSyncUpdate(data);
      if (data.type === "sync_complete") {
        console.log('data, setting sync complete to true', data)
        setIsSyncCompleted(true);
      }
    });

    return () => {
      if (socketRef.current) {
        addLocalMessage("Disconnected to server");
        socketRef.current.disconnect();
      }
    };
  }, [onConnect, onSyncUpdate]);

  const handleSocketMessage = (message, id, params = {}) => {
    if (socketRef.current) {
      socketRef.current.emit("start_sync", { step: message, stepId: id, ...params });
      setIsSyncCompleted(false);
    }
  };

  const handleDisconnect = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      addLocalMessage("Disconnected to server");
    }
  };

  const handleConnect = () => {
    if (!socketRef.current || !socketRef.current.connected) {
      socketRef.current = io(SOCKET_URL);
      addLocalMessage("Reconnecting to server");
      console.log("Socket (re)connecting");
    }
  };

  const handleLogClear = () =>
    setMessages([
      { step: "", message: "Log cleared", timestamp: new Date().toISOString() },
    ]);

  return {
    messages,
    handleSocketMessage,
    handleDisconnect,
    handleConnect,
    handleLogClear,
    isSyncCompleted,
    setIsSyncCompleted
  };
}
