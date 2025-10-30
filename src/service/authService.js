import axiosInstance from '../utils/axios';

// Demo credentials for development
const DEMO_CREDENTIALS = {
  email: 'demo@gm.com',
  password: 'demo123'
};

const DEMO_USER = {
  id: 1,
  name: 'Demo User',
  email: 'demo@gm.com',
  role: 'admin'
};

export class AuthService {
  static async login(credentials) {
    try {
      const {email, password} = credentials;
      const response = await axiosInstance.post('/auth/login', {type: 'local', email, password});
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
        error: error.response?.data?.error || 'Invalid credentials. Please try again',
      };
    }
  }

  static async register(userData) {
    try {
      const response = await axiosInstance.post('/auth/signup', userData);
      const { user} = response.data;

      return {
        success: true,
        user,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Registration failed',
      };
    }
  }

  static async forgotPassword(email) {
    try {
      await axiosInstance.post('/auth/forgot-password', { email });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to send reset link',
      };
    }
  }
}
