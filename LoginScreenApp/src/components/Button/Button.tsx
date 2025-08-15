/**
 * Custom Button component with loading states and variants
 * Follows React Native best practices and accessibility guidelines
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  TouchableOpacityProps,
} from 'react-native';
import theme from '../../styles/theme';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  /**
   * Button text content
   */
  title: string;

  /**
   * Button variant
   */
  variant?: 'primary' | 'secondary' | 'text';

  /**
   * Button size
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Whether the button is in loading state
   */
  loading?: boolean;

  /**
   * Whether the button is disabled
   */
  disabled?: boolean;

  /**
   * Full width button
   */
  fullWidth?: boolean;

  /**
   * Custom style for the button container
   */
  style?: ViewStyle;

  /**
   * Custom style for the button text
   */
  textStyle?: TextStyle;

  /**
   * Loading indicator color
   */
  loadingColor?: string;

  /**
   * Accessibility label
   */
  accessibilityLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
  loadingColor,
  accessibilityLabel,
  onPress,
  ...rest
}) => {
  const isDisabled = disabled || loading;

  const buttonStyles = [
    styles.button,
    styles[`${variant}Button`],
    styles[`${size}Button`],
    fullWidth && styles.fullWidth,
    isDisabled && styles.disabledButton,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    isDisabled && styles.disabledText,
    textStyle,
  ];

  const getLoadingColor = () => {
    if (loadingColor) {
      return loadingColor;
    }

    switch (variant) {
      case 'primary':
        return theme.colors.white;
      case 'secondary':
        return theme.colors.primary;
      case 'text':
        return theme.colors.primary;
      default:
        return theme.colors.white;
    }
  };

  return (
    <TouchableOpacity
      {...rest}
      style={buttonStyles}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{disabled: isDisabled}}>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={getLoadingColor()}
          testID="button-loading-indicator"
        />
      ) : (
        <Text style={textStyles} testID="button-text">
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },

  // Variants
  primaryButton: {
    backgroundColor: theme.colors.buttonPrimaryBackground,
  },

  secondaryButton: {
    backgroundColor: theme.colors.buttonSecondaryBackground,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },

  textButton: {
    backgroundColor: 'transparent',
  },

  // Sizes
  smallButton: {
    height: 36,
    paddingHorizontal: theme.spacing.md,
  },

  mediumButton: {
    height: theme.layout.buttonHeight,
    paddingHorizontal: theme.spacing.lg,
  },

  largeButton: {
    height: 56,
    paddingHorizontal: theme.spacing.xl,
  },

  // States
  disabledButton: {
    backgroundColor: theme.colors.buttonDisabledBackground,
    borderColor: theme.colors.buttonDisabledBackground,
    ...theme.shadows.none,
  },

  fullWidth: {
    width: '100%',
  },

  // Text styles
  text: {
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    textAlign: 'center',
  },

  // Text variants
  primaryText: {
    color: theme.colors.buttonPrimaryText,
  },

  secondaryText: {
    color: theme.colors.buttonSecondaryText,
  },

  textText: {
    color: theme.colors.primary,
  },

  // Text sizes
  smallText: {
    fontSize: theme.typography.fontSize.sm,
    lineHeight: theme.typography.lineHeight.sm,
  },

  mediumText: {
    fontSize: theme.typography.fontSize.md,
    lineHeight: theme.typography.lineHeight.md,
  },

  largeText: {
    fontSize: theme.typography.fontSize.lg,
    lineHeight: theme.typography.lineHeight.lg,
  },

  disabledText: {
    color: theme.colors.buttonDisabledText,
  },
});

export default Button;
