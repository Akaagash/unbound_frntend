import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-card sticky top-0 z-50 border-b" style={{ borderColor: 'var(--border-color)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg" style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', color: '#000' }}>
                <span>UG</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>Unbounded Gateway</h1>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-1">
              <Link
                to="/dashboard"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/dashboard')
                    ? 'text-white'
                    : ''
                }`}
                style={isActive('/dashboard') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
              >
                Dashboard
              </Link>
              <Link
                to="/commands"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/commands')
                    ? 'text-white'
                    : ''
                }`}
                style={isActive('/commands') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
              >
                Commands
              </Link>
              <Link
                to="/history"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/history')
                    ? 'text-white'
                    : ''
                }`}
                style={isActive('/history') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
              >
                History
              </Link>
              {isAdmin && (
                <>
                  <Link
                    to="/admin/rules"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/admin/rules')
                        ? 'text-white'
                        : ''
                    }`}
                    style={isActive('/admin/rules') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                  >
                    Rules
                  </Link>
                  <Link
                    to="/admin/users"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/admin/users')
                        ? 'text-white'
                        : ''
                    }`}
                    style={isActive('/admin/users') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                  >
                    Users
                  </Link>
                  <Link
                    to="/admin/commands"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/admin/commands')
                        ? 'text-white'
                        : ''
                    }`}
                    style={isActive('/admin/commands') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                  >
                    Approvals
                  </Link>
                  <Link
                    to="/admin/logs"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/admin/logs')
                        ? 'text-white'
                        : ''
                    }`}
                    style={isActive('/admin/logs') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                  >
                    Logs
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* User Info */}
            <div className="hidden md:flex items-center space-x-3 px-3 py-1.5 rounded-lg border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-sm" style={{ background: 'var(--accent-primary)' }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="text-sm">
                <div className="font-medium" style={{ color: 'var(--text-primary)' }}>{user?.name}</div>
                {isAdmin && (
                  <div className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Administrator
                  </div>
                )}
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all border"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg text-white font-medium text-sm transition-all"
              style={{ background: 'var(--error)' }}
            >
              Logout
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ color: 'var(--text-primary)' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 space-y-1 border-t" style={{ borderColor: 'var(--border-color)' }}>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/dashboard') ? 'text-white' : ''
              }`}
              style={isActive('/dashboard') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
            >
              Dashboard
            </Link>
            <Link
              to="/commands"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/commands') ? 'text-white' : ''
              }`}
              style={isActive('/commands') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
            >
              Commands
            </Link>
            <Link
              to="/history"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/history') ? 'text-white' : ''
              }`}
              style={isActive('/history') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
            >
              History
            </Link>
            {isAdmin && (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin/dashboard') ? 'text-white' : ''
                  }`}
                  style={isActive('/admin/dashboard') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                >
                  Admin
                </Link>
                <Link
                  to="/admin/rules"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin/rules') ? 'text-white' : ''
                  }`}
                  style={isActive('/admin/rules') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                >
                  Rules
                </Link>
                <Link
                  to="/admin/users"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin/users') ? 'text-white' : ''
                  }`}
                  style={isActive('/admin/users') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                >
                  Users
                </Link>
                  <Link
                    to="/admin/commands"
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/admin/commands')
                        ? 'text-white'
                        : ''
                    }`}
                    style={isActive('/admin/commands') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                  >
                    Approvals
                  </Link>
                  <Link
                  to="/admin/logs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin/logs') ? 'text-white' : ''
                  }`}
                  style={isActive('/admin/logs') ? { background: 'var(--accent-primary)' } : { color: 'var(--text-secondary)' }}
                >
                  Logs
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;



