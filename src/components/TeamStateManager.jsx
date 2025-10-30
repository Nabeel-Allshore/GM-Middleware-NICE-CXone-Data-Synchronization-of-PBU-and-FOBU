import React, { useState, useEffect } from "react";
import { Button, Select, Space, Card, Typography, Alert, Spin } from "antd";
import { useTeamState } from "../hooks/useTeamState";
import { useTeam } from "../hooks/useTeam";

const { Text } = Typography;

/**
 * Example component showing how to use the team state management
 * This can be used in other parts of your application
 */
const TeamStateManager = () => {
  const [selectedTeams, setSelectedTeams] = useState([]);
  const { updateTeamState, updateStateLoading, lastUpdateError, clearError } =
    useTeamState();

  // Get actual teams from the useTeam hook
  const { data: teams, fetchJobs, loading: teamsLoading } = useTeam();

  // Fetch teams when component mounts
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleUpdateState = async () => {
    try {
      await updateTeamState(selectedTeams, "update", {
        showSuccessMessage: true,
        showErrorMessage: true,
      });
    } catch (error) {
      // Error is already handled by the hook
      console.log("Error handled by hook:", error);
    }
  };

  const handleRemoveState = async () => {
    try {
      await updateTeamState(selectedTeams, "remove", {
        showSuccessMessage: true,
        showErrorMessage: true,
      });
    } catch (error) {
      console.log("Error handled by hook:", error);
    }
  };

  // Transform teams data for the Select component
  const teamOptions =
    teams?.data?.teams?.map((team) => ({
      label: team.teamName,
      value: team.teamId,
    })) || [];

  return (
    <Card title="Team State Manager" style={{ margin: 16 }}>
      <Space direction="vertical" style={{ width: "100%" }}>
        <div>
          <Text strong>Select Teams:</Text>
          <Select
            mode="multiple"
            style={{ width: "100%", marginTop: 8 }}
            placeholder="Select teams to manage"
            value={selectedTeams}
            onChange={setSelectedTeams}
            options={teamOptions}
            loading={teamsLoading}
            disabled={teamsLoading}
            allowClear
          />
          {teamsLoading && (
            <div style={{ marginTop: 8, fontSize: "12px", color: "#1890ff" }}>
              Loading teams...
            </div>
          )}
        </div>

        <Space>
          <Button
            type="primary"
            onClick={handleUpdateState}
            loading={updateStateLoading}
            disabled={selectedTeams.length === 0}
          >
            Update Team State
          </Button>

          <Button
            danger
            onClick={handleRemoveState}
            loading={updateStateLoading}
            disabled={selectedTeams.length === 0}
          >
            Remove Team State
          </Button>

          <Button onClick={clearError}>Clear Error</Button>
        </Space>

        {lastUpdateError && (
          <Alert
            message="Last Update Error"
            description={lastUpdateError}
            type="error"
            showIcon
            closable
            onClose={clearError}
          />
        )}

        <Text type="secondary">
          This component demonstrates how to use the team state management
          service in other parts of your application.
        </Text>
      </Space>
    </Card>
  );
};

export default TeamStateManager;
