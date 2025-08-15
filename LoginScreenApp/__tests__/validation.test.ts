/**
 * Validation utility tests
 * Tests form validation logic used throughout the application
 */

import {
  validateEmail,
  validatePassword,
  validateRequired,
  validateForm,
  sanitizeInput,
  formatErrorMessage,
} from '../src/utils/validation';

describe('Validation Utilities', () => {
  describe('validateEmail', () => {
    it('should validate correct email addresses', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org',
        'test123@test-domain.com',
      ];

      validEmails.forEach(email => {
        const result = validateEmail(email);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject invalid email addresses', () => {
      const invalidEmails = [
        '',
        '   ',
        'invalid-email',
        '@example.com',
        'test@',
        'test.example.com',
        'test@.com',
        'test @example.com',
      ];

      invalidEmails.forEach(email => {
        const result = validateEmail(email);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });

    it('should provide specific error messages', () => {
      const emptyResult = validateEmail('');
      expect(emptyResult.error).toBe('Email is required');

      const invalidResult = validateEmail('invalid-email');
      expect(invalidResult.error).toBe('Please enter a valid email address');
    });
  });

  describe('validatePassword', () => {
    it('should validate correct passwords', () => {
      const validPasswords = [
        'password123',
        'myPass1',
        'StrongP4ss',
        'test123abc',
      ];

      validPasswords.forEach(password => {
        const result = validatePassword(password);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject invalid passwords', () => {
      const invalidPasswords = [
        '',
        '12345', // Too short
        'password', // No numbers
        '12345678', // No letters
        'a'.repeat(129), // Too long
      ];

      invalidPasswords.forEach(password => {
        const result = validatePassword(password);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });

    it('should provide specific error messages', () => {
      const emptyResult = validatePassword('');
      expect(emptyResult.error).toBe('Password is required');

      const shortResult = validatePassword('123');
      expect(shortResult.error).toBe('Password must be at least 6 characters');

      const noNumberResult = validatePassword('password');
      expect(noNumberResult.error).toBe(
        'Password must contain at least one letter and one number',
      );
    });
  });

  describe('validateRequired', () => {
    it('should validate non-empty strings', () => {
      const result = validateRequired('test value', 'Field');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should reject empty or whitespace-only strings', () => {
      const emptyValues = ['', '   ', '\t\n'];

      emptyValues.forEach(value => {
        const result = validateRequired(value, 'Test Field');
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Test Field is required');
      });
    });
  });

  describe('validateForm', () => {
    const mockValidators = {
      email: validateEmail,
      password: validatePassword,
    };

    it('should validate a form with all valid fields', () => {
      const formData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const result = validateForm(formData, mockValidators);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should return errors for invalid fields', () => {
      const formData = {
        email: 'invalid-email',
        password: '123',
      };

      const result = validateForm(formData, mockValidators);
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
      expect(result.errors.password).toBeDefined();
    });
  });

  describe('sanitizeInput', () => {
    it('should remove HTML tags and trim whitespace', () => {
      const input = '  <script>alert("xss")</script>  test  ';
      const result = sanitizeInput(input);
      expect(result).toBe('scriptalert("xss")/script  test');
    });

    it('should limit input length', () => {
      const longInput = 'a'.repeat(1500);
      const result = sanitizeInput(longInput);
      expect(result.length).toBe(1000);
    });
  });

  describe('formatErrorMessage', () => {
    it('should capitalize and add period to error messages', () => {
      expect(formatErrorMessage('email is required')).toBe(
        'Email is required.',
      );
      expect(formatErrorMessage('invalid format')).toBe('Invalid format.');
    });

    it('should handle messages that already end with period', () => {
      expect(formatErrorMessage('Error message.')).toBe('Error message.');
    });

    it('should handle empty or undefined messages', () => {
      expect(formatErrorMessage('')).toBe('');
      expect(formatErrorMessage(undefined)).toBe('');
    });
  });
});
