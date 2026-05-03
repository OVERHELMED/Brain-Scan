import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Bell, ChevronDown, Menu, X, Sun, Moon, User, Settings, LogOut } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    // Default to dark if no theme is saved
    return savedTheme ? savedTheme === 'dark' : true;
  });
  const location = useLocation();

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/login';
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Upload Scan', path: '/upload' },
    { label: 'History', path: '/history' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" id="main-navbar">
      <div className="container">
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          <div className="navbar-logo-icon">
            <Brain size={20} />
          </div>
          <div className="navbar-logo-text">
            Brain<span>Scan</span> AI
          </div>
        </Link>

        {/* Center Links */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? 'active' : ''}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Day/Night Toggle */}
          <div
            className="navbar-theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            id="theme-toggle"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </div>

          <div className="navbar-notification" id="notification-bell">
            <Bell size={18} />
            <span className="navbar-notification-dot"></span>
          </div>

          <div className="navbar-user-container">
            <div className="navbar-user" id="user-menu" onClick={toggleDropdown}>
              <div className="navbar-avatar">
                {user?.picture ? (
                  <img src={user.picture} alt="User" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                ) : (
                  user?.name?.charAt(0) || 'U'
                )}
              </div>
              <span className="navbar-username">{user?.name || user?.email || 'User'}</span>
              <ChevronDown size={14} className={`dropdown-chevron ${dropdownOpen ? 'open' : ''}`} />
            </div>

            {dropdownOpen && (
              <div className="navbar-dropdown">
                <div className="dropdown-header">
                  <p className="dropdown-name">{user?.name}</p>
                  <p className="dropdown-email">{user?.email}</p>
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item">
                  <User size={16} /> Profile
                </Link>
                <Link to="/settings" className="dropdown-item">
                  <Settings size={16} /> Settings
                </Link>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>

          {/* Hamburger */}
          <div
            className="navbar-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            id="hamburger-menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={isActive(link.path) ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
