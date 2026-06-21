import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
};
