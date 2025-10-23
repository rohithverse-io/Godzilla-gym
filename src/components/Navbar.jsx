import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Menu, X, LogOut, User, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout, userProfile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Different links based on user role
  const getMemberLinks = () => [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'AI Plans', path: '/ai-plans' },
    { name: 'Attendance', path: '/attendance' },
    { name: 'Chat', path: '/chat' },
    { name: 'Billing', path: '/billing' },
  ];

  const getTrainerLinks = () => [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'AI Plans', path: '/ai-plans' },
    { name: 'Members', path: '/members' },
    { name: 'Chat', path: '/chat' },
    { name: 'Schedule', path: '/book-session' },
  ];

  const userLinks = user 
    ? (userProfile?.role === 'trainer' ? getTrainerLinks() : getMemberLinks())
    : [];

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setShowUserMenu(false);
  };

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="p-2 rounded-lg bg-gradient-to-br from-crimson via-royal-purple to-neon-violet"
              >
                <Dumbbell size={28} className="text-white" />
              </motion.div>
              <span className="text-xl font-montserrat font-bold gradient-text">
                GODZILLA GYM
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {[...navLinks, ...userLinks].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-neon-violet'
                      : 'text-soft-gray hover:text-white'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-crimson via-royal-purple to-neon-violet"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Auth Buttons / User Menu */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 glass-card px-4 py-2 rounded-lg"
                  >
                    <User size={20} />
                    <div className="flex flex-col items-start">
                      <span className="text-sm font-medium">{userProfile?.name || user.email?.split('@')[0]}</span>
                      <span className="text-xs text-neon-violet capitalize">{userProfile?.role || 'member'}</span>
                    </div>
                  </motion.button>

                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-56 glass-card rounded-xl overflow-hidden shadow-2xl border border-white/20"
                        style={{
                          background: 'rgba(10, 10, 15, 0.95)',
                          backdropFilter: 'blur(20px)',
                          boxShadow: '0 8px 32px 0 rgba(181, 23, 255, 0.2)'
                        }}
                      >
                        {/* User Info Header */}
                        <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-crimson/10 via-royal-purple/10 to-neon-violet/10">
                          <div className="text-sm font-semibold">{userProfile?.name || user?.email?.split('@')[0]}</div>
                          <div className="text-xs text-neon-violet capitalize mt-0.5">{userProfile?.role || 'member'}</div>
                        </div>
                        
                        {/* Menu Items */}
                        <div className="py-2">
                          <Link
                            to="/settings"
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gradient-to-r hover:from-neon-violet/20 hover:to-royal-purple/20 transition-all duration-200 group"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <SettingsIcon size={18} className="text-soft-gray group-hover:text-neon-violet transition-colors" />
                            <span className="text-sm group-hover:text-white transition-colors">Settings</span>
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gradient-to-r hover:from-crimson/20 hover:to-royal-purple/20 transition-all duration-200 text-left group"
                          >
                            <LogOut size={18} className="text-soft-gray group-hover:text-crimson transition-colors" />
                            <span className="text-sm group-hover:text-white transition-colors">Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openAuthModal('login')}
                    className="px-6 py-2 text-sm font-medium text-white hover:text-neon-violet transition-colors"
                  >
                    Login
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openAuthModal('signup')}
                    className="btn-primary text-sm"
                  >
                    Join Now
                  </motion.button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg glass-card"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 bg-gradient-to-b from-space-black/95 to-space-black/98"
              style={{ backdropFilter: 'blur(20px)' }}
            >
              <div className="px-4 py-6 space-y-2">
                {/* User Info in Mobile Menu */}
                {user && (
                  <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-crimson/10 via-royal-purple/10 to-neon-violet/10 border border-white/10">
                    <div className="text-sm font-semibold">{userProfile?.name || user?.email?.split('@')[0]}</div>
                    <div className="text-xs text-neon-violet capitalize mt-0.5">{userProfile?.role || 'member'}</div>
                  </div>
                )}
                
                {[...navLinks, ...userLinks].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-3 px-4 rounded-lg transition-all duration-200 ${
                      location.pathname === link.path
                        ? 'bg-gradient-to-r from-neon-violet/20 to-royal-purple/20 text-white border border-neon-violet/30'
                        : 'text-soft-gray hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                {user ? (
                  <>
                    <Link
                      to="/settings"
                      onClick={() => setIsOpen(false)}
                      className="block py-3 px-4 rounded-lg text-soft-gray hover:bg-white/5 hover:text-white transition-all duration-200"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="block w-full text-left py-3 px-4 rounded-lg text-soft-gray hover:bg-gradient-to-r hover:from-crimson/20 hover:to-royal-purple/20 hover:text-white transition-all duration-200"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3 pt-4">
                    <button
                      onClick={() => {
                        openAuthModal('login');
                        setIsOpen(false);
                      }}
                      className="w-full py-3 text-center glass-card rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        openAuthModal('signup');
                        setIsOpen(false);
                      }}
                      className="w-full btn-primary"
                    >
                      Join Now
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        setMode={setAuthMode}
      />
    </>
  );
};

export default Navbar;
