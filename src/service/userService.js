import { API_CONFIG } from '../config';
import axiosInstance from '../utils/axios';

export class UserService {
  static async updateUserProfile(updatedUserValue, id) {
    try {
      const response = await axiosInstance.put(`auth/user/${id}`, updatedUserValue)
      const { user, token } = response.data;

      return {
        success: true,
        user,
        accessToken: token,
        refreshToken: null,
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.error || 'Failed to update profile!',
      };
    }
  }

  static async passwordChange(payload, id) {
    try {
        await axiosInstance.post(`auth/change-password/${id}`, payload)

      return {
        success: true,
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.error || 'Failed to change password!',
      };
    }
  }

  static async getUsers() {
    try {
      const response = await axiosInstance.get('auth/users')
      return {
        success: true,
        users: response?.data
      };
    } catch (error) {
       return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch users!',
      };
    }
  }
  static async getMyUser() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const tokenFromQuery = urlParams.get("token");
      const authToken = localStorage.getItem(API_CONFIG.TOKEN_KEY);
      const effectiveAuthToken = tokenFromQuery || authToken;

      const response = await axiosInstance.get(`auth/user`, {
        headers: {
          Authorization: `Bearer ${effectiveAuthToken}`
        }
      });
      return {
        success: true,
        user: response?.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch user!',
      };
    }
  }
}
