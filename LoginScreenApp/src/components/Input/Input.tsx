/**
 * Custom Input component with validation and error states
 * Supports different input types and accessibility features
 */

import React, {useState, useCallback} from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import theme from '../../styles/theme';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  /**
   * Input label
   */
  label?: string;

  /**
   * Placeholder text
   */
  placeholder?: string;

  /**
   * Input value
   */
  value: string;

  /**
   * Input change handler
   */
  onChangeText: (text: string) => void;

  /**
   * Input blur handler
   */
  onBlur?: () => void;

  /**
   * Input focus handler
   */
  onFocus?: () => void;

  /**
   * Error message to display
   */
  error?: string;

  /**
   * Whether the input is disabled
   */
  disabled?: boolean;

  /**
   * Input type for special handling
   */
  inputType?: 'text' | 'email' | 'password' | 'number';

  /**
   * Whether to show password visibility toggle
   */
  showPasswordToggle?: boolean;

  /**
   * Custom container style
   */
  containerStyle?: ViewStyle;

  /**
   * Custom input style
   */
  inputStyle?: TextStyle;

  /**
   * Custom label style
   */
  labelStyle?: TextStyle;

  /**
   * Custom error style
   */
  errorStyle?: TextStyle;

  /**
   * Whether input is required
   */
  required?: boolean;

  /**
   * Accessibility label
   */
  accessibilityLabel?: string;

  /**
   * Test ID for testing
   */
  testID?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  onBlur,
  onFocus,
  error,
  disabled = false,
  inputType = 'text',
  showPasswordToggle = false,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  required = false,
  accessibilityLabel,
  testID,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const hasError = Boolean(error);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    onFocus?.();
  }, [onFocus]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    onBlur?.();
  }, [onBlur]);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const getKeyboardType = () => {
    switch (inputType) {
      case 'email':
        return 'email-address';
      case 'number':
        return 'numeric';
      default:
        return 'default';
    }
  };

  const getAutoCompleteType = () => {
    switch (inputType) {
      case 'email':
        return 'email';
      case 'password':
        return 'password';
      default:
        return 'off';
    }
  };

  const getSecureTextEntry = () => {
    if (inputType === 'password' && showPasswordToggle) {
      return !isPasswordVisible;
    }
    return inputType === 'password';
  };

  const containerStyles = [styles.container, containerStyle];

  const inputContainerStyles = [
    styles.inputContainer,
    isFocused && styles.inputContainerFocused,
    hasError && styles.inputContainerError,
    disabled && styles.inputContainerDisabled,
  ];

  const textInputStyles = [
    styles.input,
    inputStyle,
    disabled && styles.inputDisabled,
  ];

  const labelStyles = [
    styles.label,
    required && styles.labelRequired,
    hasError && styles.labelError,
    labelStyle,
  ];

  const errorStyles = [styles.error, errorStyle];

  return (
    <View style={containerStyles}>
      {label && (
        <Text style={labelStyles} testID={`${testID}-label`}>
          {label}
          {required && <Text style={styles.requiredIndicator}> *</Text>}
        </Text>
      )}

      <View style={inputContainerStyles}>
        <TextInput
          {...rest}
          style={textInputStyles}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType={getKeyboardType()}
          autoComplete={getAutoCompleteType()}
          secureTextEntry={getSecureTextEntry()}
          editable={!disabled}
          accessibilityLabel={accessibilityLabel || label}
          accessibilityHint={error}
          accessibilityState={{disabled}}
          testID={testID}
        />

        {showPasswordToggle && inputType === 'password' && (
          <TouchableOpacity
            style={styles.passwordToggle}
            onPress={togglePasswordVisibility}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            testID={`${testID}-password-toggle`}>
            <Text style={styles.passwordToggleText}>
              {isPasswordVisible ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {hasError && (
        <Text style={errorStyles} testID={`${testID}-error`}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },

  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },

  labelRequired: {
    // Additional styling for required fields
  },

  labelError: {
    color: theme.colors.error,
  },

  requiredIndicator: {
    color: theme.colors.error,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.inputBackground,
    paddingHorizontal: theme.spacing.md,
    minHeight: theme.layout.inputHeight,
  },

  inputContainerFocused: {
    borderColor: theme.colors.inputBorderFocused,
    borderWidth: 2,
  },

  inputContainerError: {
    borderColor: theme.colors.inputBorderError,
    borderWidth: 2,
  },

  inputContainerDisabled: {
    backgroundColor: theme.colors.gray200,
    borderColor: theme.colors.gray300,
  },

  input: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    paddingVertical: theme.spacing.sm,
  },

  inputDisabled: {
    color: theme.colors.textSecondary,
  },

  passwordToggle: {
    padding: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },

  passwordToggleText: {
    fontSize: theme.typography.fontSize.lg,
  },

  error: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
});

export default Input;
