import axiosInstance from "../utils/axios";

export async function fetchTeams() {
  try {
    const response = await axiosInstance.get(`/getAllTeams`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || "Failed to fetch logs!",
    };
  }
}

export async function updateTeamState(teamIds, action = "update") {
  if (!teamIds || teamIds.length === 0) {
    return { success: false, error: "No team IDs provided" };
  }
  try {
    const response = await axiosInstance.post(`/updateTeamState`, {
      teamIds,
      action,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error: error?.response?.data?.error || "Failed to update team state",
    };
  }
}

export async function updateMultipleTeamStates(teamIds, action = "update") {
  return updateTeamState(teamIds, action);
}
