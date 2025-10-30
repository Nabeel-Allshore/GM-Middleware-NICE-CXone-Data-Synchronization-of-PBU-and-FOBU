import axiosInstance from '../utils/axios';

export class HistoryService {

  static async fetchHistoryLog(params) {
    try {
      const response = await axiosInstance.get(`history?${params.toString()}`)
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
