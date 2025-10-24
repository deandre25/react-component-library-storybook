// Common types used across components
export type Size = 'sm' | 'md' | 'lg';
export type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
export type Position = 'top' | 'bottom' | 'left' | 'right';

// Toast related types
export type ToastType = 'info' | 'success' | 'error' | 'warning';

export interface ToastItem {
  id: string;
  message: string;
  title?: string;
  type?: ToastType;
  duration?: number;
  showProgress?: boolean;
  closable?: boolean;
}

// Input related types
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  clearable?: boolean;
  size?: Size;
  variant?: Variant;
}

// Sidebar related types
export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
  activeItemId?: string;
  onItemClick?: (itemId: string) => void;
}

// Theme types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    error: string;
    warning: string;
    info: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
}
