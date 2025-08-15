/**
 * Login Screen Component
 *
 * A comprehensive login screen implementing React Native best practices:
 * - Form validation with real-time feedback
 * - Accessibility support
 * - Loading states and error handling
 * - Responsive design
 * - Security best practices
 */

import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  SafeAreaView,
} from 'react-native';
import {Button, Input, LoadingSpinner} from '../../components';
import {useAuth} from '../../hooks/useAuth';
import type {LoginCredentials} from '../../types/auth';
import theme from '../../styles/theme';

export interface LoginScreenProps {
  /**
   * Navigation object for screen transitions
   */
  navigation?: any;

  /**
   * Route parameters
   */
  route?: any;

  /**
   * Callback for successful login
   */
  onLoginSuccess?: (user: any) => void;

  /**
   * Callback for navigation to signup
   */
  onNavigateToSignup?: () => void;

  /**
   * Callback for forgot password
   */
  onForgotPassword?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  navigation: _navigation,
  onLoginSuccess,
  onNavigateToSignup,
  onForgotPassword,
}) => {
  // Form state
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  // Auth hook
  const {
    login,
    loading,
    error,
    formErrors,
    validateField,
    clearError,
    isAuthenticated,
    user,
  } = useAuth();

  // Handle successful authentication
  useEffect(() => {
    if (isAuthenticated && user) {
      onLoginSuccess?.(user);

      // Show success message
      Alert.alert(
        'Welcome!',
        `Hello ${user.name}, you have successfully logged in.`,
        [{text: 'Continue', style: 'default'}],
      );
    }
  }, [isAuthenticated, user, onLoginSuccess]);

  // Form field handlers
  const handleEmailChange = useCallback(
    (email: string) => {
      setCredentials(prev => ({...prev, email}));

      // Real-time validation after first submit attempt
      if (hasAttemptedSubmit) {
        validateField('email', email);
      }
    },
    [hasAttemptedSubmit, validateField],
  );

  const handlePasswordChange = useCallback(
    (password: string) => {
      setCredentials(prev => ({...prev, password}));

      // Real-time validation after first submit attempt
      if (hasAttemptedSubmit) {
        validateField('password', password);
      }
    },
    [hasAttemptedSubmit, validateField],
  );

  const handleEmailBlur = useCallback(() => {
    if (hasAttemptedSubmit) {
      validateField('email', credentials.email);
    }
  }, [hasAttemptedSubmit, validateField, credentials.email]);

  const handlePasswordBlur = useCallback(() => {
    if (hasAttemptedSubmit) {
      validateField('password', credentials.password);
    }
  }, [hasAttemptedSubmit, validateField, credentials.password]);

  // Form submission
  const handleSubmit = useCallback(async () => {
    setHasAttemptedSubmit(true);
    clearError();

    const success = await login(credentials);

    if (!success) {
      // Focus on first field with error
      if (formErrors.email) {
        // In a real app, you might focus the email input here
      } else if (formErrors.password) {
        // In a real app, you might focus the password input here
      }
    }
  }, [credentials, login, clearError, formErrors]);

  // Navigation handlers
  const handleSignupPress = useCallback(() => {
    onNavigateToSignup?.();
  }, [onNavigateToSignup]);

  const handleForgotPasswordPress = useCallback(() => {
    onForgotPassword?.();
  }, [onForgotPassword]);

  // Demo account helper
  const handleDemoAccountPress = useCallback(() => {
    setCredentials({
      email: 'demo@example.com',
      password: 'password123',
      rememberMe: false,
    });

    Alert.alert(
      'Demo Account',
      'Demo credentials have been filled in. Tap "Sign In" to continue.',
      [{text: 'OK'}],
    );
  }, []);

  // Render loading overlay
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <LoadingSpinner message="Signing you in..." testID="login-loading" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title} testID="login-title">
              Welcome Back
            </Text>
            <Text style={styles.subtitle} testID="login-subtitle">
              Sign in to your account
            </Text>
          </View>

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText} testID="login-error">
                {error}
              </Text>
            </View>
          )}

          {/* Login Form */}
          <View style={styles.form}>
            <Input
              label="Email Address"
              placeholder="Enter your email"
              value={credentials.email}
              onChangeText={handleEmailChange}
              onBlur={handleEmailBlur}
              inputType="email"
              error={formErrors.email}
              required
              testID="login-email-input"
              accessibilityLabel="Email address input"
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={credentials.password}
              onChangeText={handlePasswordChange}
              onBlur={handlePasswordBlur}
              inputType="password"
              showPasswordToggle
              error={formErrors.password}
              required
              testID="login-password-input"
              accessibilityLabel="Password input"
            />

            {/* Action Buttons */}
            <View style={styles.actions}>
              <Button
                title="Sign In"
                onPress={handleSubmit}
                loading={loading}
                disabled={loading}
                fullWidth
                testID="login-submit-button"
                accessibilityLabel="Sign in button"
              />

              <Button
                title="Forgot Password?"
                variant="text"
                onPress={handleForgotPasswordPress}
                style={styles.forgotButton}
                testID="login-forgot-password-button"
                accessibilityLabel="Forgot password button"
              />
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?{' '}
              <Text
                style={styles.linkText}
                onPress={handleSignupPress}
                testID="login-signup-link">
                Sign Up
              </Text>
            </Text>

            {/* Demo Account Helper */}
            <Button
              title="Use Demo Account"
              variant="secondary"
              size="small"
              onPress={handleDemoAccountPress}
              style={styles.demoButton}
              testID="login-demo-button"
              accessibilityLabel="Fill demo account credentials"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.layout.screenPadding,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },

  title: {
    fontSize: theme.typography.fontSize.xxxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },

  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  errorContainer: {
    backgroundColor: theme.colors.error + '10', // 10% opacity
    borderColor: theme.colors.error,
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },

  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.sm,
    textAlign: 'center',
  },

  form: {
    marginBottom: theme.spacing.xl,
  },

  actions: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.md,
  },

  forgotButton: {
    alignSelf: 'center',
  },

  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: theme.spacing.xl,
    gap: theme.spacing.lg,
  },

  footerText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  linkText: {
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeight.medium,
  },

  demoButton: {
    marginTop: theme.spacing.md,
  },
});

export default LoginScreen;
