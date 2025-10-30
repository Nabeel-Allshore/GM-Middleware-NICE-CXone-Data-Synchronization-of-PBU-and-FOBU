import { useCallback, useEffect, useMemo, useState } from 'react';
import { UserService } from '../service/userService';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../redux/feature/login/loginSlice';
import { SyncService } from '../service/SyncService';
import { setJobs } from '../redux/feature/login/syncSlice';

export const useSync = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const data = useSelector(state => state.sync.jobs)

  const dispatch = useDispatch();

  const fetchJobs = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await SyncService.fetchSyncJobs();

      if (result.success) {
        dispatch(setJobs(result.data));
        setSuccess(true);


        return result;
      } else {
        toast.error(result?.error || 'Job fetching failed. Please try again.');
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Fetching failed due to a network or server error',
      };
    } finally {
      setLoading(false);
    }
  };

  const submitJob = async (payload) => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await SyncService.submitSheduleJob(payload);

      if (result.success) {
        setSuccess(true);
        toast.success(result.data.message);
        return result;
      } else {
        toast.error(result?.error || 'Job shedule failed. Please try again.');
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Job shedule failed due to a network or server error',
      };
    } finally {
      setLoading(false);
    }
  };

  const disableJob = async (id) => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await SyncService.disableJob(id);

      if (result.success) {
        setSuccess(true);
        toast.success(result.data.message);
        return result;
      } else {
        toast.error(result?.error || 'Job disable failed. Please try again.');
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Job disable failed due to a network or server error',
      };
    } finally {
      setLoading(false);
      fetchJobs(); // Refresh jobs after disabling
    }
  };

  useEffect(() => {
    fetchJobs()
  }, [])

  return {
    loading,
    success,
    data,
    submitJob,
    disableJob
  };
};
