/**
 * Design system constants and theme configuration
 * Following Material Design and iOS Human Interface Guidelines
 */

export const colors = {
  // Primary brand colors
  primary: '#007AFF', // iOS blue
  primaryDark: '#0056CC',
  primaryLight: '#4DA3FF',

  // Secondary colors
  secondary: '#FF6B35', // Accent orange
  secondaryDark: '#E55A2B',
  secondaryLight: '#FF8A5A',

  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
  gray100: '#F5F5F7', // Very light gray
  gray200: '#E5E5EA', // Light gray
  gray300: '#C7C7CC', // Medium light gray
  gray400: '#8E8E93', // Medium gray
  gray500: '#636366', // Dark gray
  gray600: '#48484A', // Very dark gray
  gray900: '#1C1C1E', // Almost black

  // Status colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',

  // Background colors
  background: '#FFFFFF',
  surface: '#F2F2F7',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Text colors
  text: '#1C1C1E',
  textSecondary: '#8E8E93',
  textTertiary: '#C7C7CC',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',

  // Border colors
  border: '#C7C7CC',
  divider: '#E5E5EA',

  // Input colors
  inputBackground: '#F2F2F7',
  inputBorder: '#C7C7CC',
  inputBorderFocused: '#007AFF',
  inputBorderError: '#FF3B30',

  // Button colors
  buttonPrimaryBackground: '#007AFF',
  buttonPrimaryText: '#FFFFFF',
  buttonSecondaryBackground: '#F2F2F7',
  buttonSecondaryText: '#007AFF',
  buttonDisabledBackground: '#E5E5EA',
  buttonDisabledText: '#8E8E93',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const typography = {
  // Font families
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },

  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  // Line heights
  lineHeight: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 36,
    xxxl: 40,
  },

  // Font weights
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
} as const;

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
} as const;

export const layout = {
  // Screen padding
  screenPadding: spacing.lg,

  // Component heights
  inputHeight: 48,
  buttonHeight: 48,
  headerHeight: 60,

  // Breakpoints for responsive design
  breakpoints: {
    small: 375,
    medium: 768,
    large: 1024,
  },
} as const;

// Animation durations
export const animations = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// Common style mixins
export const mixins = {
  // Centered content
  center: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },

  // Row layout
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },

  // Column layout
  column: {
    flexDirection: 'column' as const,
  },

  // Full width and height
  fill: {
    flex: 1,
  },

  // Absolute positioning
  absoluteFill: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
} as const;

export default {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  layout,
  animations,
  mixins,
};
