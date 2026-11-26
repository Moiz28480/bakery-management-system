import { useQuery, useMutation } from '@tanstack/react-query';
import { authService } from './authService';
import { queryClient } from '../client/queryClient';
import {
  getAuthToken,
  setAuthSession,
  clearAuthSession,
} from '../client/sessionManager';

export const AUTH_QUERY_KEYS = {
  all: ['auth'],
  profile: ['auth', 'profile'],
};

/**
 * Hook to perform user login
 */
export const useLogin = (options = {}) => {
  return useMutation({
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: (data, variables, context) => {
      setAuthSession(data);
      queryClient.setQueryData(AUTH_QUERY_KEYS.profile, data);
      options.onSuccess?.(data, variables, context);

    },
    ...options,
  });
};

/**
 * Hook to send OTP code to email
 */
export const useSendOtp = (options = {}) => {
  return useMutation({
    mutationFn: (payload) => authService.sendOtp(payload),
    ...options,
  });
};

/**
 * Hook to verify OTP code
 */
export const useVerifyOtp = (options = {}) => {
  return useMutation({
    mutationFn: (payload) => authService.verifyOtp(payload),
    ...options,
  });
};

/**
 * Hook to reset password after OTP verification
 */
export const useResetPassword = (options = {}) => {
  return useMutation({
    mutationFn: (payload) => authService.resetPassword(payload),
    ...options,
  });
};

/**
 * Hook to fetch current user profile
 */
export const useProfile = (options = {}) => {
  const hasToken = Boolean(getAuthToken());
  return useQuery({
    queryKey: AUTH_QUERY_KEYS.profile,
    queryFn: () => authService.getProfile(),
    enabled: hasToken,
    staleTime: 1000 * 60 * 15,
    ...options,
  });
};

/**
 * Hook to update profile
 */
export const useUpdateProfile = (options = {}) => {
  return useMutation({
    mutationFn: (data) => authService.updateProfile(data),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.profile });
      options.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};

/**
 * Hook to log out
 */
export const useLogout = (options = {}) => {
  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: (data, error, variables, context) => {
      clearAuthSession();
      queryClient.clear();
      options.onSettled?.(data, error, variables, context);
      window.location.href = '/login';
    },
    ...options,
  });
};
