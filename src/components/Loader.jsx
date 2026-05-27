import React from 'react';

/**
 * Loader component that displays a CSS spinner.
 * @param {string} variant - 'accent' for theme colored spinner, otherwise white.
 */
const Loader = ({ variant = 'white' }) => {
  return (
    <div 
      className={`spinner ${variant === 'accent' ? 'spinner-accent' : ''}`}
      role="status"
      aria-label="Loading"
    />
  );
};

export default Loader;
