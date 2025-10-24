// Common types used across components
export type Size = 'sm' | 'md' | 'lg';
export type Variant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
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
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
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
