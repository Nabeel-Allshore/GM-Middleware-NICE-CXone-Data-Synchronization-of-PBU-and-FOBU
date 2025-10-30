import { useCallback, useMemo, useState } from 'react';
import { UserService } from '../service/userService';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../redux/feature/login/loginSlice';

export const useUser = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const user = useSelector((state) => state.user?.user);

  const dispatch = useDispatch();

  const updateProfile = async (updatedData, userId) => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await UserService.updateUserProfile(updatedData, userId);

      if (result.success) {
        toast.success('Profile updated successfully!');
        if(user.UserId === userId) dispatch(userLogin(result.user));
        setSuccess(true);


        return result;
      } else {
        toast.error(result?.error || 'Profile update failed. Please try again.');
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Update failed due to a network or server error',
      };
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (payload, userId) => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await UserService.passwordChange(payload, userId);

      if (result.success) {
        toast.success('Password change successfully!', {position: 'bottom-right'});
        setSuccess(true);


        return result;
      } else {
        toast.error(result?.error || 'Password update failed. Please try again.', {position: 'bottom-right'});
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Update failed due to a network or server error',
      };
    } finally {
      setLoading(false);
    }
  };

  const getAllUsers = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      const result = await UserService.getUsers();

      if (result.success) {
        setSuccess(true);

        setUsers(result.users?.data)
        return result;
      } else {
        toast.error(result?.error || 'Something went wrong. Please try again.');
        return result;
      }

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      return {
        success: false,
        error: 'Fetched failed due to a network or server error',
      };
    } finally {
      setLoading(false);
    }
  };

  const updateSearchQuery = useCallback((query) => {
        setSearchQuery(query);
    }, []);

  const filteredUsers = useMemo(() => {
      if (!searchQuery.trim()) {
          return users;
      }

      const query = searchQuery.toLowerCase();
      return users.filter(user =>
          user.FirstName?.toLowerCase().includes(query) ||
          user.LastName?.toLowerCase().includes(query) ||
          user.UserEmail?.toLowerCase().includes(query)
      );
    }, [users, searchQuery]);

  return {
    loading,
    success,
    users: filteredUsers,
    updateProfile,
    updatePassword,
    getAllUsers,
    updateSearchQuery
  };
};
