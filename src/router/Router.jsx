import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicRoute from './PublicRoute';
import PrivateRoute from './PrivateRoute';
import LoginPage from '../pages/LoginPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import DashboardPage from '../pages/DashboardPage';
import SyncScheduler from '../pages/syncScheduler/SyncScheduler';
import SyncLogs from '../pages/syncLogs/SyncLogs';
import JobHistory from '../pages/jobHistory/JobHistory';
import UserProfile from '../pages/userProfile/UserProfile';
import NiceSettings from '../pages/niceSettings/NiceSettings';
import UserManagement from '../pages/userManagement/UserManagement';
import { ROUTES } from '../config';
import Notification from '../pages/notification/Notification';
import ChangePassword from '../pages/changePassword/ChangePassword';
import SecuritySetting from '../pages/securitySetting/SecuritySetting';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path={ROUTES.PUBLIC.LOGIN} 
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PUBLIC.FORGOT_PASSWORD} 
          element={
            <PublicRoute>
              <ForgotPasswordPage />
            </PublicRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.DASHBOARD} 
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.SYNC_SCHEDULER} 
          element={
            <PrivateRoute>
              <SyncScheduler />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.SYNC_LOGS} 
          element={
            <PrivateRoute>
              <SyncLogs />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.JOB_HISTORY} 
          element={
            <PrivateRoute>
              <JobHistory />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.USER_PROFILE} 
          element={
            <PrivateRoute>
              <UserProfile />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.NICE_SETTINGS} 
          element={
            <PrivateRoute>
              <NiceSettings />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path={ROUTES.PRIVATE.USER_MANAGEMENT.OVERVIEW} 
          element={
            <PrivateRoute>
              <UserManagement />
            </PrivateRoute>
          } 
        />

        <Route 
          path={ROUTES.PRIVATE.USER_MANAGEMENT.NOTIFICATION} 
          element={
            <PrivateRoute>
              <Notification />
            </PrivateRoute>
          } 
        />

        <Route 
          path={ROUTES.PRIVATE.USER_MANAGEMENT.CHANGE_PASSWORD} 
          element={
            <PrivateRoute>
              <ChangePassword />
            </PrivateRoute>
          } 
        />

        <Route 
          path={ROUTES.PRIVATE.USER_MANAGEMENT.SECURITY_SETTING} 
          element={
            <PrivateRoute>
              <SecuritySetting />
            </PrivateRoute>
          } 
        />
        
        <Route path="/" element={<Navigate to={ROUTES.PRIVATE.DASHBOARD} replace />} />
        <Route path="*" element={<Navigate to={ROUTES.PRIVATE.DASHBOARD} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
