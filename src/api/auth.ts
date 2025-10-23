import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, setAuthToken, setRefreshToken, clearAuthTokens } from '../utils/api';
import type { User, AuthTokens } from '../types';

interface LoginCredentials {
  username: string;
  password: string;
}

interface SignupData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const data = await apiClient<AuthTokens>('/api/auth/login/', {
        method: 'POST',
        body: JSON.stringify(credentials),
        skipAuth: true,
      });
      return data;
    },
    onSuccess: (data) => {
      setAuthToken(data.access);
      setRefreshToken(data.refresh);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: async (data: SignupData) => {
      return apiClient<User>('/api/auth/signup/', {
        method: 'POST',
        body: JSON.stringify(data),
        skipAuth: true,
      });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      try {
        await apiClient('/api/auth/logout/', { method: 'POST' });
      } catch {
        // Ignore errors
      }
    },
    onSuccess: () => {
      clearAuthTokens();
      queryClient.clear();
      window.location.href = '/login';
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => apiClient<User>('/api/auth/users/me/'),
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
