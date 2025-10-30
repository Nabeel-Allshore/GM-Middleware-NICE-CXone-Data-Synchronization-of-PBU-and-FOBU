import { useState } from 'react';
import { message } from 'antd';
import { AuthService } from '../service/authService';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { userLogin } from '../redux/feature/login/loginSlice';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const dispatch = useDispatch();

  const login = async (credentials) => {
    setLoading(true);
    setSuccess(false);
    try {
      const result = await AuthService.login(credentials);

      if (result.success) {
        setSuccess(true);
        toast.success(`Login successful Welcome ${result?.user?.FirstName}!`)
        dispatch(userLogin(result?.user))
        // Small delay to show success animation
        return result;
      } else {
        toast.error(result?.error || 'Invalid credentials. Please try again');
        return result;
      }
    } catch (error) {
      return {
        success: false,
        error: 'Login failed',
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const result = await AuthService.register(userData);
      
      if (result.success) {
        toast.success("User created successfully");
        return result;
      } else {
        message.error(result.error);
        toast.error(result?.error || 'Something went wrong. Please try again');
        return result;
      }
    } catch {
      return {
        success: false,
        error: 'Registration failed',
      };
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email) => {
    setLoading(true);
    try {
      const result = await AuthService.forgotPassword(email);
      
      if (result.success) {
        message.success('Password reset link sent to your email');
        return result;
      } else {
        message.error(result.error);
        return result;
      }
    } catch {
      message.error('Failed to send reset link');
      return {
        success: false,
        error: 'Failed to send reset link',
      };
    } finally {
      setLoading(false);
    }
  };


  return {
    login,
    register,
    forgotPassword,
    loading,
    success,
  };
};
