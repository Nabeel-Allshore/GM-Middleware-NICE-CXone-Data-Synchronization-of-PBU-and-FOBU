import { useState } from "react";
import { toast } from "react-toastify";
import { fetchTeams } from "../service/teamService";

export const useTeam = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [data, setData] = useState([]);

  const fetchJobs = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await fetchTeams();

      if (result.success) {
        // sort teams in alphabetic order, mutating here is fine
        result?.data?.data?.sort?.((a,b)=>a.name.localeCompare(b.name))

        setData(result.data);
        setSuccess(true);
        return result;
      } else {
        toast.error(
          result?.error || "Teams fetching failed. Please try again."
        );
        return result;
      }
    } catch (error) {
      console.log('error', error)
      toast.error("Something went wrong. Please try again.");
      return {
        success: false,
        error: "Fetching failed due to a network or server error",
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    success,
    data,
    fetchJobs,
  };
};
