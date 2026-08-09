// components/Navbar.jsx
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <nav className={`navbar ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="nav-container">
        <div className="brand-section">
          <div className={`brand-icon ${isDarkMode ? 'dark' : 'light'}`}>🎯</div>
          <div className={`brand-text ${isDarkMode ? 'dark' : 'light'}`}>Interview Agent</div>
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li className={`nav-link ${isDarkMode ? 'dark' : 'light'}`}>
            <span className="link-icon">🏠</span> Home
          </li>
          <li className={`nav-link ${isDarkMode ? 'dark' : 'light'}`}>
            <span className="link-icon">📊</span> Dashboard
          </li>
          <li className={`nav-link ${isDarkMode ? 'dark' : 'light'}`}>
            <span className="link-icon">📚</span> Resources
          </li>
          <li className={`nav-link cta-link ${isDarkMode ? 'dark' : 'light'}`}>
            <span className="link-icon">🎯</span> Start Practice
          </li>
          <li className="nav-link theme-toggle">
            <button 
              className={`theme-btn ${isDarkMode ? 'dark' : 'light'}`}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;