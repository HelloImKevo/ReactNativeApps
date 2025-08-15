/**
 * Form validation utilities
 * Provides reusable validation functions for common form fields
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates email address format
 */
export const validateEmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return {isValid: false, error: 'Email is required'};
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {isValid: false, error: 'Please enter a valid email address'};
  }

  return {isValid: true};
};

/**
 * Validates password strength
 */
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return {isValid: false, error: 'Password is required'};
  }

  if (password.length < 6) {
    return {isValid: false, error: 'Password must be at least 6 characters'};
  }

  if (password.length > 128) {
    return {isValid: false, error: 'Password must be less than 128 characters'};
  }

  // Check for at least one letter and one number
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasLetter || !hasNumber) {
    return {
      isValid: false,
      error: 'Password must contain at least one letter and one number',
    };
  }

  return {isValid: true};
};

/**
 * Validates password confirmation
 */
export const validatePasswordConfirmation = (
  password: string,
  confirmPassword: string,
): ValidationResult => {
  if (!confirmPassword) {
    return {isValid: false, error: 'Please confirm your password'};
  }

  if (password !== confirmPassword) {
    return {isValid: false, error: 'Passwords do not match'};
  }

  return {isValid: true};
};

/**
 * Validates required text fields
 */
export const validateRequired = (
  value: string,
  fieldName: string,
): ValidationResult => {
  if (!value.trim()) {
    return {isValid: false, error: `${fieldName} is required`};
  }

  return {isValid: true};
};

/**
 * Validates username format
 */
export const validateUsername = (username: string): ValidationResult => {
  if (!username.trim()) {
    return {isValid: false, error: 'Username is required'};
  }

  if (username.length < 3) {
    return {isValid: false, error: 'Username must be at least 3 characters'};
  }

  if (username.length > 20) {
    return {isValid: false, error: 'Username must be less than 20 characters'};
  }

  // Only allow alphanumeric characters and underscores
  const usernameRegex = /^[a-zA-Z0-9_]+$/;
  if (!usernameRegex.test(username)) {
    return {
      isValid: false,
      error: 'Username can only contain letters, numbers, and underscores',
    };
  }

  return {isValid: true};
};

/**
 * Validates phone number format
 */
export const validatePhoneNumber = (phoneNumber: string): ValidationResult => {
  if (!phoneNumber.trim()) {
    return {isValid: false, error: 'Phone number is required'};
  }

  // Remove all non-digit characters for validation
  const digitsOnly = phoneNumber.replace(/\D/g, '');

  if (digitsOnly.length < 10) {
    return {isValid: false, error: 'Please enter a valid phone number'};
  }

  return {isValid: true};
};

/**
 * Validates a form with multiple fields
 */
export const validateForm = (
  formData: Record<string, any>,
  validationRules: Record<string, (value: any) => ValidationResult>,
): {isValid: boolean; errors: Record<string, string>} => {
  const errors: Record<string, string> = {};
  let isValid = true;

  Object.keys(validationRules).forEach(field => {
    const validator = validationRules[field];
    const result = validator(formData[field]);

    if (!result.isValid) {
      errors[field] = result.error || '';
      isValid = false;
    }
  });

  return {isValid, errors};
};

/**
 * Debounced validation function
 * Useful for real-time validation without overwhelming the user
 */
export const createDebouncedValidator = (
  validator: (value: string) => ValidationResult,
  delay: number = 300,
) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (value: string, callback: (result: ValidationResult) => void) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      const result = validator(value);
      callback(result);
    }, delay);
  };
};

/**
 * Sanitizes user input to prevent common security issues
 */
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 1000); // Limit length
};

/**
 * Formats error messages for display
 */
export const formatErrorMessage = (error: string | undefined): string => {
  if (!error) {
    return '';
  }

  // Capitalize first letter and ensure it ends with a period
  const formatted = error.charAt(0).toUpperCase() + error.slice(1);
  return formatted.endsWith('.') ? formatted : `${formatted}.`;
};

export default {
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateRequired,
  validateUsername,
  validatePhoneNumber,
  validateForm,
  createDebouncedValidator,
  sanitizeInput,
  formatErrorMessage,
};
