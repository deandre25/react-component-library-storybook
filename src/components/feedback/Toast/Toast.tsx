import { useEffect, useState, useCallback } from "react";
import type { ToastType } from "../../../types";
import { TOAST_TYPES, TOAST_EXIT_ANIMATION_DURATION } from "../../../constants/components";
import "./Toast.styles.css";

export type ToastProps = {
  message: string;
  title?: string;
  duration?: number; // ms
  onClose?: () => void;
  type?: ToastType;
  showProgress?: boolean;
  closable?: boolean;
};

const getToastIcon = (type: ToastType): string => {
  switch (type) {
    case TOAST_TYPES.SUCCESS:
      return "✅";
    case TOAST_TYPES.ERROR:
      return "❌";
    case TOAST_TYPES.WARNING:
      return "⚠️";
    case TOAST_TYPES.INFO:
    default:
      return "ℹ️";
  }
};

export default function Toast({
  message,
  title,
  duration = 3000,
  onClose,
  type = "info",
  showProgress = true,
  closable = true,
}: ToastProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = useCallback(() => {
    setIsExiting(true);
    // Wait for exit animation to complete before calling onClose
    setTimeout(() => {
      onClose?.();
    }, TOAST_EXIT_ANIMATION_DURATION);
  }, [onClose]);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, handleClose]);

  return (
    <div 
      className={`rc-toast rc-toast-${type} ${isExiting ? "exiting" : ""}`} 
      role="alert"
      aria-live="polite"
    >
      <div className="rc-toast-icon">{getToastIcon(type)}</div>
      
      <div className="rc-toast-content">
        {title && <div className="rc-toast-title">{title}</div>}
        <div className="rc-toast-message">{message}</div>
      </div>

      {closable && (
        <button
          aria-label="Close notification"
          className="rc-toast-close"
          onClick={handleClose}
          type="button"
        >
          ×
        </button>
      )}

      {showProgress && duration > 0 && (
        <div 
          className="rc-toast-progress"
          style={{ animationDuration: `${duration}ms` }}
        />
      )}
    </div>
  );
}
