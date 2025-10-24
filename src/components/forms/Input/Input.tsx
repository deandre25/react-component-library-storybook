import { useState, forwardRef } from "react";
import type { InputProps } from "../../../types";
import { INPUT_TYPES } from "../../../constants/components";
import "./Input.styles.css";

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ type = "text", clearable, value, onChange, size, variant, ...rest }, ref) => {
    const [visible, setVisible] = useState(false);
    const [internalValue, setInternalValue] = useState(value || "");
    const isPassword = type === INPUT_TYPES.PASSWORD;
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      if (isControlled) {
        // For controlled inputs, we need to trigger onChange with empty value
        const syntheticEvent = {
          target: { value: "" },
          currentTarget: { value: "" }
        } as React.ChangeEvent<HTMLInputElement>;
        onChange?.(syntheticEvent);
      } else {
        setInternalValue("");
      }
    };

    return (
      <div className="rc-input-wrapper">
        <input
          ref={ref}
          type={isPassword ? (visible ? "text" : "password") : type}
          className="rc-input"
          value={currentValue}
          onChange={handleChange}
          {...rest}
        />

        {isPassword && (
          <button
            aria-label={visible ? "Hide password" : "Show password"}
            className="rc-input-icon"
            onClick={() => setVisible((v) => !v)}
            type="button"
            tabIndex={-1}
          >
            {visible ? "👁️‍🗨️" : "👁️"}
          </button>
        )}

        {clearable && currentValue && (
          <button
            aria-label="Clear input"
            className="rc-input-clear"
            type="button"
            onClick={handleClear}
            tabIndex={-1}
          >
            ×
          </button>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
