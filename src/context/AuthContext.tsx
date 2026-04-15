import {
  createContext,
  useEffect,
  useState,
  type ReactNode
} from 'react';
import axios from 'axios';
import { apiClient } from '../api/client';
import type { AuthResponse, User } from '../types';

const SESSION_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  register: (payload: { name: string; email: string; password: string }) => Promise<AuthResponse>;
  login: (payload: { email: string; password: string }) => Promise<AuthResponse>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = async (): Promise<User | null> => {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/refresh');
      setUser(response.data.user);
      return response.data.user;
    } catch {
      setUser(null);
      return null;
    }
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await apiClient.get<{ user: User }>('/auth/me');
        setUser(response.data.user);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          await refreshSession();
          return;
        }

        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (!user) {
      return;
    }

    const refreshInterval = window.setInterval(() => {
      void refreshSession();
    }, SESSION_REFRESH_INTERVAL_MS);

    return () => {
      window.clearInterval(refreshInterval);
    };
  }, [user]);

  const register = async (payload: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', payload);
    setUser(response.data.user);
    return response.data;
  };

  const login = async (payload: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', payload);
    setUser(response.data.user);
    return response.data;
  };

  const logout = async (): Promise<void> => {
    await apiClient.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
