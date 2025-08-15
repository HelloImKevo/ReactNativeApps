/**
 * Loading Spinner component for indicating loading states
 * Follows accessibility best practices
 */

import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import theme from '../../styles/theme';

export interface LoadingSpinnerProps {
  /**
   * Size of the spinner
   */
  size?: 'small' | 'large';

  /**
   * Color of the spinner
   */
  color?: string;

  /**
   * Loading message to display
   */
  message?: string;

  /**
   * Whether to show the loading message
   */
  showMessage?: boolean;

  /**
   * Custom container style
   */
  style?: ViewStyle;

  /**
   * Custom text style
   */
  textStyle?: TextStyle;

  /**
   * Test ID for testing
   */
  testID?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = theme.colors.primary,
  message = 'Loading...',
  showMessage = true,
  style,
  textStyle,
  testID,
}) => {
  const containerStyles = [styles.container, style];

  const messageStyles = [styles.message, textStyle];

  return (
    <View
      style={containerStyles}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      testID={testID}>
      <ActivityIndicator
        size={size}
        color={color}
        testID={`${testID}-indicator`}
      />

      {showMessage && message && (
        <Text style={messageStyles} testID={`${testID}-message`}>
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },

  message: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
});

export default LoadingSpinner;
