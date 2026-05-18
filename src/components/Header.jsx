import React from 'react';
import { Server, Sun, Moon } from 'lucide-react';

const Header = ({ healthStatus, theme, toggleTheme }) => {
  return (
    <header className="navbar">
      <div className="logo-container">
        <div className="logo-icon">
          <Server size={22} strokeWidth={2.5} />
        </div>
        <span className="logo-text">Priorate Flow</span>
      </div>

      <div className="nav-actions">
        {/* API Status */}
        <div className={`api-health-badge ${healthStatus === "error" ? "error" : ""}`}>
          <span className="api-health-dot"></span>
          <span>
            {healthStatus === "checking" && "Connecting..."}
            {healthStatus === "ok" && "Worker Active"}
            {healthStatus === "error" && "Worker Offline"}
          </span>
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme} 
          className="theme-toggle-btn"
          title="Toggle theme mode"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
