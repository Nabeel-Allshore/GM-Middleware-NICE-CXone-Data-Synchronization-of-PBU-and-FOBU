import React from "react";
import { Navigate } from "react-router-dom";
import { Spin } from "antd";
import { useAuthContext } from "../context/AuthContext";
import PrivateLayout from "../components/PrivateLayout";

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuthContext();
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <PrivateLayout>{children}</PrivateLayout>;
};

export default PrivateRoute;
