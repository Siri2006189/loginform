import React from 'react';
import Loader from './Loader';

/**
 * Reusable Button component.
 * @param {string} type - Button element type ('submit', 'button', etc.)
 * @param {boolean} disabled - Whether the button is disabled
 * @param {boolean} loading - Whether the button is in a loading/submitting state
 * @param {ReactNode} children - Inner content/label of the button
 * @param {string} variant - 'primary' or others
 * @param {function} onClick - Optional click handler
 */
const Button = ({
  type = 'button',
  disabled = false,
  loading = false,
  children,
  variant = 'primary',
  onClick,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? <Loader /> : children}
    </button>
  );
};

export default Button;
