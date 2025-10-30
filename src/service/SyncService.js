import axiosInstance from '../utils/axios';

export class SyncService {
  static async fetchSyncJobs() {
    try {
      const response = await axiosInstance.get('sync/jobs')
      const data = response.data.data?.map((job) => ({
          ...job,
          weeklyDays: job.weeklyDays ? JSON.parse(job.weeklyDays) : [],
        }));

      return {
        success: true,
        data
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch jobs!',
      };
    }
  }

  static async submitSheduleJob(requestPayload) {
    try {
      const response = await axiosInstance.post('sync/job', requestPayload)
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.error || 'Failed to shedule job!',
      };
    }
  }
  static async disableJob(id) {
    try {
      const response = await axiosInstance.post(`sync/job/disabled/${id}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to disable job!',
      };
    }
  }
}
