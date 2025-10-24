import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/designTokens';

export const lightTheme = {
  colors: {
    primary: COLORS.primary[500],
    secondary: COLORS.neutral[500],
    success: COLORS.success[500],
    error: COLORS.error[500],
    warning: COLORS.warning[500],
    info: COLORS.primary[500],
    background: '#ffffff',
    surface: COLORS.neutral[50],
    text: COLORS.neutral[700],
    textSecondary: COLORS.neutral[500],
  },
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS,
} as const;

export const darkTheme = {
  colors: {
    primary: COLORS.primary[500],
    secondary: COLORS.neutral[400],
    success: COLORS.success[500],
    error: COLORS.error[500],
    warning: COLORS.warning[500],
    info: COLORS.primary[500],
    background: '#1a1a1a',
    surface: '#2a2a2a',
    text: '#ffffff',
    textSecondary: COLORS.neutral[300],
  },
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.3)',
    md: '0 4px 8px rgba(0, 0, 0, 0.3)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.3)',
  },
} as const;

export type Theme = typeof lightTheme;
