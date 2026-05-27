import React, { useState } from 'react';
import { FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';

/**
 * Reusable InputField component supporting floating labels, left icons, password show/hide, and error states.
 */
const InputField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  error,
  leftIcon: LeftIcon,
  required = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const handlePasswordToggle = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className={`input-container ${error ? 'has-error' : ''}`}>
      <div className="input-wrapper">
        {LeftIcon && (
          <span className="input-icon-left">
            <LeftIcon />
          </span>
        )}
        
        <input
          type={inputType}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`input-field ${isPassword ? 'has-right-icon' : ''}`}
          placeholder=" " /* Crucial for CSS floating label trigger */
          required={required}
          {...props}
        />
        
        {label && (
          <label htmlFor={name} className="input-label">
            {label}
          </label>
        )}

        {isPassword && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={handlePasswordToggle}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={0}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      
      {error && (
        <span className="input-error-msg" id={`${name}-error`}>
          <FiAlertCircle /> {error}
        </span>
      )}
    </div>
  );
};

export default InputField;
