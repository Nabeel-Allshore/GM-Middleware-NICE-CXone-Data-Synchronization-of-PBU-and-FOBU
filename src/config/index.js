export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  SOCKET_BASE_URL: import.meta.env.VITE_SOCKET_API_BASE_URL || "http://localhost:5000/sync",
  TIMEOUT: 30000,
  TOKEN_KEY: "gm_auth_token",
  REFRESH_TOKEN_KEY: "gm_refresh_token",
};

export const APP_CONFIG = {
  APP_NAME: "GM Middleware",
  VERSION: "1.0.0",
  ENVIRONMENT: import.meta.env.MODE,
};

export const ROUTES = {
  PUBLIC: {
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
  },
  PRIVATE: {
    DASHBOARD: "/dashboard",
    SYNC_JOB: "/sync-job",
    SYNC_SCHEDULER: "/sync-scheduler",
    SYNC_LOGS: "/sync-logs",
    JOB_HISTORY: "/job-history",
    USER_PROFILE: "/user-profile",
    NICE_SETTINGS: "/nice-settings",
    USER_MANAGEMENT: {
      OVERVIEW: "/user-management/overview",
      ADD: "/user-management/add",
      NOTIFICATION: "/notification",
      CHANGE_PASSWORD: "/change-password",
      SECURITY_SETTING: "/security-setting",
    },
    PROFILE: "/user-profile",
    SETTINGS: "/settings",
  },
};
