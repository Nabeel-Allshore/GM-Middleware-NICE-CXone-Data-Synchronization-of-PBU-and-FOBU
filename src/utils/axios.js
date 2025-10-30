import axios from 'axios';
import { API_CONFIG } from '../config';
import { message } from 'antd';

const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(API_CONFIG.TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

     // Do NOT intercept if it's login or refresh endpoint
    const ignoredPaths = ['/auth/login', '/auth/refresh'];
    const isIgnored = ignoredPaths.some(path => originalRequest.url?.includes(path));

    if (isIgnored) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem(API_CONFIG.REFRESH_TOKEN_KEY);
      
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });
          
          const { access_token, refresh_token } = response.data;
          localStorage.setItem(API_CONFIG.TOKEN_KEY, access_token);
          localStorage.setItem(API_CONFIG.REFRESH_TOKEN_KEY, refresh_token);
          
          processQueue(null, access_token);
          
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          localStorage.removeItem(API_CONFIG.TOKEN_KEY);
          localStorage.removeItem(API_CONFIG.REFRESH_TOKEN_KEY);
          window.location.href = '/login';
          message.error('Session expired. Please login again.');
        }
      } else {
        localStorage.removeItem(API_CONFIG.TOKEN_KEY);
        window.location.href = '/login';
        message.error('Please login to continue.');
      }
      
      isRefreshing = false;
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
