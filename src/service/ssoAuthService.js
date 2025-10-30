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

export class SSOAuthService {
  static async ssoLogin() {
    try {
      const response = await axiosInstance.post('/auth/login', {type: 'sso'});

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login Error. Please try again',
      };
    }
  }
}
