import axiosInstance from '../utils/axios';

export class LogService {

  static async fetchLog(params) {
    try {
      const response = await axiosInstance.get(`logs?${params.toString()}`)
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch logs!',
      };
    }
  }
}
