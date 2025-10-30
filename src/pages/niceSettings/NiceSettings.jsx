import React, { useState, useEffect, useCallback } from "react";
import { Card, Space, Select, Button } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import PageHeader from "../../components/PageHeader";
import { useTeam } from "../../hooks/useTeam";
import { updateTeamState } from "../../service/teamService";
import { toast } from "react-toastify";

const NiceCxoneSettingForm = () => {

  // Teams dropdown state
  const { data: teams, fetchJobs, loading: teamsLoading } = useTeam();
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [initialTeams, setInitialTeams] = useState([]);
  const [updating, setUpdating] = useState(false);
  
  useEffect(() => {
    fetchJobs();
  }, []);
  useEffect(() => {
    const activeTeams = teams?.data?.filter(team => team.localActive).map(team => team.teamId) || [];
    setSelectedTeams(activeTeams);
    setInitialTeams(activeTeams);
  }, [teams]);

  const handleTeamChange = useCallback((selectedTeamIds) => {
    setSelectedTeams(selectedTeamIds);
  }, []);

  const hasChanges = (() => {
    const a = [...(initialTeams || [])].sort();
    const b = [...(selectedTeams || [])].sort();
    if (a.length !== b.length) return true;
    return a.some((v, i) => v !== b[i]);
  })();

  const handleReset = () => {
    setSelectedTeams(initialTeams || []);
  };

  const handleUpdate = async () => {
    if (!hasChanges || updating) return;
    try {
      setUpdating(true);
      const res = await updateTeamState(selectedTeams, "update");
      if (res.success) {
        toast.success("Teams updated successfully");
        await fetchJobs();
      } else {
        toast.error(res.error || "Failed to update teams");
      }
    } catch (e) {
      toast.error(e?.message || "Failed to update teams");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Space direction="vertical" size={0} style={{ width: "100%" }}>
      <PageHeader
        icon={<SettingOutlined />}
        title="NICE CXone Settings"
        subtitle="Configure integration settings for NICE CXone platform."
      />

      <Card>
        {/* Teams Dropdown (multi-select) */}
        <div style={{ marginBottom: 0 }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Select Teams:
          </label>
          <Select
            mode="multiple"
            allowClear={false}
            style={{ width: "100%", marginBottom: 8 }}
            placeholder="Select teams"
            value={selectedTeams}
            loading={teamsLoading}
            disabled={teamsLoading}
            onChange={handleTeamChange}
            options={teams?.data?.map((team) => ({
              label: team.name,
              value: team.teamId,
            }))}
            optionFilterProp="label"
          />
          {teamsLoading && (
            <div style={{ marginTop: 8, fontSize: "12px", color: "#1890ff" }}>
              Loading teams...
            </div>
          )}
        </div>
        <Space style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={handleReset} disabled={!hasChanges || updating}>
            Reset
          </Button>
          <Button
            type="primary"
            onClick={handleUpdate}
            disabled={!hasChanges}
            loading={updating}
          >
            Save
          </Button>
        </Space>
      </Card>
    </Space>
  );
};

export default NiceCxoneSettingForm;
