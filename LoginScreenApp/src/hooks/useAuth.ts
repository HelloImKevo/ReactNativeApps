/**
 * Authentication hook for managing login state and actions
 * Follows the patterns observed in enterprise React Native applications
 */

import {useState, useCallback, useReducer} from 'react';
import {Alert} from 'react-native';
import type {
  AuthState,
  AuthAction,
  LoginCredentials,
  AuthResponse,
  AuthUser,
} from '../types/auth';
import {
  validateEmail,
  validatePassword,
  validateForm,
  type ValidationResult,
} from '../utils/validation';

// Initial authentication state
const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
};

// Auth state reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null,
      };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        error: null,
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload.error,
      };

    case 'LOGOUT':
      return {
        ...initialAuthState,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Mock authentication service
// In a real app, this would make API calls to your backend
const mockAuthService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock validation
    if (
      credentials.email === 'demo@example.com' &&
      credentials.password === 'password123'
    ) {
      const user: AuthUser = {
        id: '1',
        email: credentials.email,
        name: 'Demo User',
        avatar: 'https://via.placeholder.com/100',
      };

      return {
        success: true,
        user,
        token: 'mock-jwt-token-12345',
      };
    }

    // Simulate different error scenarios
    if (credentials.email === 'locked@example.com') {
      return {
        success: false,
        error: 'Account is temporarily locked. Please try again later.',
      };
    }

    if (credentials.email === 'unverified@example.com') {
      return {
        success: false,
        error: 'Please verify your email address before logging in.',
      };
    }

    return {
      success: false,
      error: 'Invalid email or password. Please try again.',
    };
  },
};

/**
 * Custom hook for authentication management
 */
export const useAuth = () => {
  const [authState, dispatch] = useReducer(authReducer, initialAuthState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  /**
   * Validates login form data
   */
  const validateLoginForm = useCallback((credentials: LoginCredentials) => {
    const {isValid, errors} = validateForm(credentials, {
      email: validateEmail,
      password: validatePassword,
    });

    setFormErrors(errors);
    return isValid;
  }, []);

  /**
   * Performs login with given credentials
   */
  const login = useCallback(
    async (credentials: LoginCredentials) => {
      // Clear previous errors
      dispatch({type: 'CLEAR_ERROR'});
      setFormErrors({});

      // Validate form data
      if (!validateLoginForm(credentials)) {
        return false;
      }

      try {
        dispatch({type: 'LOGIN_START'});

        const response = await mockAuthService.login(credentials);

        if (response.success && response.user && response.token) {
          // Store token securely (in a real app, use Keychain/KeyStore)
          // await SecureStore.setItemAsync('authToken', response.token);

          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user: response.user,
              token: response.token,
            },
          });

          return true;
        } else {
          dispatch({
            type: 'LOGIN_FAILURE',
            payload: {error: response.error || 'Login failed'},
          });

          return false;
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Network error occurred';

        dispatch({
          type: 'LOGIN_FAILURE',
          payload: {error: errorMessage},
        });

        return false;
      }
    },
    [validateLoginForm],
  );

  /**
   * Logs out the current user
   */
  const logout = useCallback(async () => {
    try {
      // Clear stored token (in a real app)
      // await SecureStore.deleteItemAsync('authToken');

      dispatch({type: 'LOGOUT'});

      Alert.alert('Logged Out', 'You have been successfully logged out.', [
        {text: 'OK'},
      ]);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  /**
   * Clears authentication errors
   */
  const clearError = useCallback(() => {
    dispatch({type: 'CLEAR_ERROR'});
    setFormErrors({});
  }, []);

  /**
   * Validates a single field in real-time
   */
  const validateField = useCallback((field: string, value: string) => {
    let result: ValidationResult;

    switch (field) {
      case 'email':
        result = validateEmail(value);
        break;
      case 'password':
        result = validatePassword(value);
        break;
      default:
        return;
    }

    setFormErrors(prev => ({
      ...prev,
      [field]: result.isValid ? '' : result.error || '',
    }));

    return result;
  }, []);

  /**
   * Attempts to restore authentication state on app launch
   */
  const restoreAuth = useCallback(async () => {
    try {
      // In a real app, check for stored token and validate it
      // const token = await SecureStore.getItemAsync('authToken');
      // if (token) {
      //   const response = await validateToken(token);
      //   if (response.valid) {
      //     dispatch({
      //       type: 'LOGIN_SUCCESS',
      //       payload: { user: response.user, token }
      //     });
      //   }
      // }
    } catch (error) {
      console.error('Auth restoration error:', error);
    }
  }, []);

  return {
    // State
    isAuthenticated: authState.isAuthenticated,
    user: authState.user,
    loading: authState.loading,
    error: authState.error,
    formErrors,

    // Actions
    login,
    logout,
    clearError,
    validateField,
    restoreAuth,
  };
};

export default useAuth;
