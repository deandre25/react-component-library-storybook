// Design tokens
export const COLORS = {
  primary: {
    50: '#e3f2fd',
    100: '#bbdefb',
    500: '#2196f3',
    600: '#1976d2',
    700: '#1565c0',
  },
  success: {
    50: '#e8f5e8',
    100: '#c8e6c9',
    500: '#4caf50',
    600: '#2e7d32',
  },
  error: {
    50: '#ffebee',
    100: '#ffcdd2',
    500: '#f44336',
    600: '#c62828',
  },
  warning: {
    50: '#fff8e1',
    100: '#ffecb3',
    500: '#ff9800',
    600: '#ef6c00',
  },
  neutral: {
    50: '#f8f9fa',
    100: '#e9ecef',
    200: '#e1e5e9',
    300: '#c1c1c1',
    400: '#a8a8a8',
    500: '#6c757d',
    600: '#495057',
    700: '#212529',
  },
} as const;

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
} as const;

export const BORDER_RADIUS = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
} as const;

export const SHADOWS = {
  sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
  md: '0 4px 8px rgba(0, 0, 0, 0.12)',
  lg: '0 8px 16px rgba(0, 0, 0, 0.12)',
  xl: '0 8px 32px rgba(0, 0, 0, 0.12)',
} as const;

export const TRANSITIONS = {
  fast: '150ms ease',
  normal: '200ms ease',
  slow: '300ms ease',
  slower: '500ms ease',
} as const;

export const BREAKPOINTS = {
  mobile: '375px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px',
} as const;
