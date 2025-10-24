import type { ToastType } from "../../../types";

export type ToastItem = {
  id: string;
  message: string;
  title?: string;
  type?: ToastType;
  duration?: number;
  showProgress?: boolean;
  closable?: boolean;
};
