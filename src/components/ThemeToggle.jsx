import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

/**
 * ThemeToggle component that switches between dark and light themes.
 * @param {string} theme - Current active theme ('light' or 'dark')
 * @param {function} toggleTheme - Callback function to toggle theme
 */
const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <div className="theme-toggle-container">
      <button
        onClick={toggleTheme}
        className="theme-toggle-btn"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        type="button"
      >
        {theme === 'light' ? <FiMoon /> : <FiSun />}
      </button>
    </div>
  );
};

export default ThemeToggle;
