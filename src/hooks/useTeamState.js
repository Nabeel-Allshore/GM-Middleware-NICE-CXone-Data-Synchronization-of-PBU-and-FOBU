import { useState, useCallback } from "react";
import { message } from "antd";
import { updateTeamState } from "../service/teamService";

/**
 * Custom hook for managing team state updates
 * @returns {Object} - Hook state and functions
 */
export const useTeamState = () => {
  const [updateStateLoading, setUpdateStateLoading] = useState(false);
  const [lastUpdateError, setLastUpdateError] = useState(null);

  /**
   * Update team state in the backend
   * @param {Array} teamIds - Array of team IDs to update
   * @param {string} action - Action to perform (default: 'update')
   * @param {Object} options - Additional options
   * @param {boolean} options.showSuccessMessage - Whether to show success message (default: true)
   * @param {boolean} options.showErrorMessage - Whether to show error message (default: true)
   * @returns {Promise<Object>} - API response
   */
  const updateTeamsState = useCallback(
    async (teamIds, action = "update", options = {}) => {
      const { showSuccessMessage = true, showErrorMessage = true } = options;

      if (!teamIds || teamIds.length === 0) {
        return null; // Don't call API if no teams selected
      }

      setUpdateStateLoading(true);
      setLastUpdateError(null);

      try {
        const result = await updateTeamState(teamIds, action);

        if (result.success && showSuccessMessage) {
          message.success("Team state updated successfully");
        } else if (!result.success && showSuccessMessage) {
          message.warning(
            result.message || "Team state update completed with warnings"
          );
        }

        return result;
      } catch (error) {
        console.error("Error updating team state:", error);
        setLastUpdateError(error.message);

        if (showErrorMessage) {
          message.error("Failed to update team state. Please try again.");
        }

        throw error;
      } finally {
        setUpdateStateLoading(false);
      }
    },
    []
  );

  /**
   * Update multiple team states
   * @param {Array} teamIds - Array of team IDs
   * @param {string} action - Action to perform
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} - API response
   */
  const updateMultipleTeamStates = useCallback(
    async (teamIds, action, options) => {
      return updateTeamsState(teamIds, action, options);
    },
    [updateTeamsState]
  );

  /**
   * Clear the last update error
   */
  const clearError = useCallback(() => {
    setLastUpdateError(null);
  }, []);

  /**
   * Reset the hook state
   */
  const reset = useCallback(() => {
    setUpdateStateLoading(false);
    setLastUpdateError(null);
  }, []);

  return {
    updateTeamState,
    updateMultipleTeamStates,
    updateStateLoading,
    lastUpdateError,
    clearError,
    reset,
  };
};

export default useTeamState;
