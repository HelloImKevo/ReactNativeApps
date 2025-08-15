/**
 * Main Application Component
 *
 * This is the root component that demonstrates the Login Screen
 * and provides navigation between different states.
 */

import React, {useState, useCallback} from 'react';
import {View, Text, StyleSheet, StatusBar, Alert} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {LoginScreen} from './src/screens';
import {Button} from './src/components';
import type {AuthUser} from './src/types/auth';
import theme from './src/styles/theme';

interface AppState {
  currentScreen: 'login' | 'home' | 'signup' | 'forgot-password';
  user: AuthUser | null;
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    currentScreen: 'login',
    user: null,
  });

  // Handle successful login
  const handleLoginSuccess = useCallback((user: AuthUser) => {
    setAppState({
      currentScreen: 'home',
      user,
    });
  }, []);

  // Handle logout
  const handleLogout = useCallback(() => {
    setAppState({
      currentScreen: 'login',
      user: null,
    });
  }, []);

  // Navigation handlers
  const handleNavigateToSignup = useCallback(() => {
    setAppState(prev => ({
      ...prev,
      currentScreen: 'signup',
    }));

    Alert.alert(
      'Navigation',
      'In a full app, this would navigate to the signup screen.',
      [
        {
          text: 'Back to Login',
          onPress: () =>
            setAppState(prev => ({...prev, currentScreen: 'login'})),
        },
      ],
    );
  }, []);

  const handleForgotPassword = useCallback(() => {
    setAppState(prev => ({
      ...prev,
      currentScreen: 'forgot-password',
    }));

    Alert.alert(
      'Forgot Password',
      'In a full app, this would navigate to the forgot password screen.',
      [
        {
          text: 'Back to Login',
          onPress: () =>
            setAppState(prev => ({...prev, currentScreen: 'login'})),
        },
      ],
    );
  }, []);

  // Render different screens based on state
  const renderCurrentScreen = () => {
    switch (appState.currentScreen) {
      case 'login':
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={handleNavigateToSignup}
            onForgotPassword={handleForgotPassword}
          />
        );

      case 'home':
        return (
          <View style={styles.homeContainer}>
            <View style={styles.homeContent}>
              <Text style={styles.welcomeTitle}>
                Welcome, {appState.user?.name}!
              </Text>

              <Text style={styles.welcomeSubtitle}>
                You have successfully logged in to the application.
              </Text>

              <View style={styles.userInfo}>
                <Text style={styles.userInfoText}>
                  Email: {appState.user?.email}
                </Text>
                <Text style={styles.userInfoText}>
                  User ID: {appState.user?.id}
                </Text>
              </View>

              <Button
                title="Log Out"
                onPress={handleLogout}
                variant="secondary"
                style={styles.logoutButton}
              />
            </View>
          </View>
        );

      default:
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={handleNavigateToSignup}
            onForgotPassword={handleForgotPassword}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
      />
      <View style={styles.container}>{renderCurrentScreen()}</View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.layout.screenPadding,
  },

  homeContent: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },

  welcomeTitle: {
    fontSize: theme.typography.fontSize.xxxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },

  welcomeSubtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },

  userInfo: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.xl,
    width: '100%',
  },

  userInfoText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },

  logoutButton: {
    width: '100%',
  },
});

export default App;
