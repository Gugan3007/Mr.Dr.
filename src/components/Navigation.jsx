import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stethoscope, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AnimatedLogo from './AnimatedLogo';

const Navigation = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-trustBlue-600 to-trustBlue-700 p-2 rounded-lg group-hover:shadow-lg transition-shadow">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <AnimatedLogo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/home"
              className={`font-medium transition-colors ${
                isActive('/home') || isActive('/')
                  ? 'text-trustBlue-600'
                  : 'text-slate-600 hover:text-trustBlue-600'
              }`}
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/assessment"
                  className={`font-medium transition-colors ${
                    isActive('/assessment')
                      ? 'text-trustBlue-600'
                      : 'text-slate-600 hover:text-trustBlue-600'
                  }`}
                >
                  Assessment
                </Link>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 px-3 py-2 bg-slate-50 rounded-lg">
                    <User className="h-4 w-4 text-trustBlue-600" />
                    <span className="text-sm font-medium text-slate-700">
                      {user.name || user.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-slate-600 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-trustBlue-600 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-t border-slate-200"
        >
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/home"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive('/home') || isActive('/')
                  ? 'bg-trustBlue-50 text-trustBlue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/assessment"
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-lg font-medium transition-colors ${
                    isActive('/assessment')
                      ? 'bg-trustBlue-50 text-trustBlue-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Assessment
                </Link>
                <div className="px-3 py-2 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-2 text-slate-700">
                    <User className="h-4 w-4" />
                    <span className="text-sm font-medium">{user.name || user.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block btn-primary text-center"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navigation;
