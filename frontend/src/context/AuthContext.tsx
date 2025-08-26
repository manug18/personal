import React, { useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthResponse } from '../types';
import { authAPI } from '../services/api';
import { AuthContext } from './auth-context';
import type { AuthContextType } from './auth-context';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'AUTH_ERROR'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' };

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: null };
    case 'AUTH_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case 'AUTH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, token: null };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const currentToken = state.token;
    if (currentToken) {
      // Try to get user profile if token exists
      authAPI
        .getProfile()
        .then((user) => {
          dispatch({
            type: 'AUTH_SUCCESS',
            payload: { user, token: currentToken },
          });
        })
        .catch(() => {
          localStorage.removeItem('token');
          dispatch({ type: 'LOGOUT' });
        });
    }
  }, [state.token]);

  const login = async (email: string, password: string) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const response: AuthResponse = await authAPI.login({ email, password });
      const user: User = {
        id: response.id,
        firstName: response.firstName,
        lastName: response.lastName,
        email: response.email,
        role: response.role as 'USER' | 'ADMIN',
      };

      localStorage.setItem('token', response.token);
      dispatch({ type: 'AUTH_SUCCESS', payload: { user, token: response.token } });
    } catch {
      dispatch({ type: 'AUTH_ERROR', payload: 'Invalid credentials' });
    }
  };

  const register = async (firstName: string, lastName: string, email: string, password: string) => {
    dispatch({ type: 'AUTH_START' });
    try {
      await authAPI.register({ firstName, lastName, email, password });
      // Auto login after registration
      await login(email, password);
    } catch {
      dispatch({ type: 'AUTH_ERROR', payload: 'Registration failed' });
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const setToken = (token: string) => {
    localStorage.setItem('token', token);
    // Trigger re-fetch of user profile
    authAPI
      .getProfile()
      .then((user) => {
        dispatch({
          type: 'AUTH_SUCCESS',
          payload: { user, token },
        });
      })
      .catch(() => {
        localStorage.removeItem('token');
        dispatch({ type: 'LOGOUT' });
      });
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    clearError,
    setToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
