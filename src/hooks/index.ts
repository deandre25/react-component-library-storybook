import { useState, useCallback, useEffect } from 'react';

// Hook for managing boolean state with common toggle operations
export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  
  return [value, { toggle, setTrue, setFalse }] as const;
};

// Hook for managing input values with validation
export const useInput = (initialValue = '', validator?: (value: string) => boolean) => {
  const [value, setValue] = useState(initialValue);
  const [isValid, setIsValid] = useState(true);
  
  const handleChange = useCallback((newValue: string) => {
    setValue(newValue);
    if (validator) {
      setIsValid(validator(newValue));
    }
  }, [validator]);
  
  const reset = useCallback(() => {
    setValue(initialValue);
    setIsValid(true);
  }, [initialValue]);
  
  return {
    value,
    setValue: handleChange,
    isValid,
    reset,
  };
};

// Hook for managing toast notifications
export const useToastNotifications = () => {
  const [toasts, setToasts] = useState<Array<{
    id: string;
    message: string;
    type: 'info' | 'success' | 'error' | 'warning';
    duration?: number;
  }>>([]);
  
  const addToast = useCallback((toast: Omit<typeof toasts[0], 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
    return id;
  }, []);
  
  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);
  
  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);
  
  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
  };
};

// Hook for managing keyboard events
export const useKeyboard = (key: string, callback: () => void, deps: unknown[] = []) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === key) {
        callback();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, callback, ...deps]);
};

// Hook for managing escape key
export const useEscapeKey = (callback: () => void, deps: unknown[] = []) => {
  useKeyboard('Escape', callback, deps);
};
