import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  loginUser,
  signupUser,
  logoutUser,
  refreshToken,
  getCurrentUser,
  updateUserProfile,
  changePassword,
  clearError,
  clearSuccess,
  selectAuth,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectAuthSuccess,
} from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Selectors
  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const success = useSelector(selectAuthSuccess);

  // Login function
  const login = useCallback(async (credentials) => {
    try {
      const result = await dispatch(loginUser(credentials)).unwrap();
      navigate('/dashboard');
      return result;
    } catch (error) {
      throw error;
    }
  }, [dispatch, navigate]);

  // Signup function
  const signup = useCallback(async (userData) => {
    try {
      const result = await dispatch(signupUser(userData)).unwrap();
      // If auto-login is enabled, navigate to dashboard
      if (result.tokens && result.tokens.access && result.tokens.refresh) {
        navigate('/dashboard');
      } else {
        navigate('/signin');
      }
      return result;
    } catch (error) {
      throw error;
    }
  }, [dispatch, navigate]);

  // Logout function
  const logout = useCallback(async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      navigate('/signin');
    } catch (error) {
      // Even if logout fails, redirect to signin
      navigate('/signin');
      throw error;
    }
  }, [dispatch, navigate]);

  // Refresh token function
  const refresh = useCallback(async () => {
    try {
      const result = await dispatch(refreshToken()).unwrap();
      return result;
    } catch (error) {
      // If refresh fails, logout user
      try {
        await dispatch(logoutUser()).unwrap();
      } catch (logoutError) {
        // Ignore logout errors
      }
      navigate('/signin');
      throw error;
    }
  }, [dispatch, navigate]);

  // Get current user function
  const getCurrentUserProfile = useCallback(async () => {
    try {
      const result = await dispatch(getCurrentUser()).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  }, [dispatch]);

  // Update profile function
  const updateProfile = useCallback(async (userData) => {
    try {
      const result = await dispatch(updateUserProfile(userData)).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  }, [dispatch]);

  // Change password function
  const changeUserPassword = useCallback(async (passwordData) => {
    try {
      const result = await dispatch(changePassword(passwordData)).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  }, [dispatch]);

  // Clear error function
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Clear success function
  const clearAuthSuccess = useCallback(() => {
    dispatch(clearSuccess());
  }, [dispatch]);

  return {
    // State
    user,
    isAuthenticated,
    loading,
    error,
    success,
    
    // Actions
    login,
    signup,
    logout,
    refresh,
    getCurrentUserProfile,
    updateProfile,
    changeUserPassword,
    clearAuthError,
    clearAuthSuccess,
  };
};
