import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User as UserIcon, Chrome, Dumbbell, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const AuthModal = ({ isOpen, onClose, mode, setMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('member');
  const [loading, setLoading] = useState(false);
  const { login, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await signup(email, password, { name, role });
      }
      onClose();
      navigate('/dashboard');
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
      navigate('/dashboard');
    } catch (error) {
      console.error('Google sign-in error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto"
          >
            <div className="glass-card w-full max-w-md sm:max-w-lg p-6 sm:p-8 md:p-10 relative my-8 max-h-[90vh] overflow-y-auto">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-montserrat font-bold gradient-text mb-2">
                  {mode === 'login' ? 'Welcome Back' : 'Join Godzilla Gym'}
                </h2>
                <p className="text-soft-gray text-sm sm:text-base">
                  {mode === 'login'
                    ? 'Sign in to continue your fitness journey'
                    : 'Start your transformation today'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-sm sm:text-base font-medium mb-3">I am a...</label>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setRole('member')}
                          className={`p-4 sm:p-5 rounded-lg border-2 transition-all min-h-[100px] sm:min-h-[120px] flex flex-col items-center justify-center ${
                            role === 'member'
                              ? 'border-neon-violet bg-neon-violet/10'
                              : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <Dumbbell className="mx-auto mb-2" size={28} />
                          <div className="text-sm sm:text-base font-medium">Member</div>
                          <div className="text-xs sm:text-sm text-soft-gray mt-1">Join the gym</div>
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setRole('trainer')}
                          className={`p-4 sm:p-5 rounded-lg border-2 transition-all min-h-[100px] sm:min-h-[120px] flex flex-col items-center justify-center ${
                            role === 'trainer'
                              ? 'border-neon-violet bg-neon-violet/10'
                              : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <Users className="mx-auto mb-2" size={28} />
                          <div className="text-sm sm:text-base font-medium">Trainer</div>
                          <div className="text-xs sm:text-sm text-soft-gray mt-1">Coach members</div>
                        </motion.button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm sm:text-base font-medium mb-2">Name</label>
                      <div className="relative">
                        <UserIcon
                          size={20}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray"
                        />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="input-glass w-full pl-10"
                          placeholder="Your name"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2">Email</label>
                  <div className="relative">
                    <Mail
                      size={20}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-glass w-full pl-10"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2">Password</label>
                  <div className="relative">
                    <Lock
                      size={20}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray"
                    />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-glass w-full pl-10"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 sm:py-4 text-base sm:text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
                </motion.button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6 sm:my-8">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-soft-gray text-sm sm:text-base">or</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Google Sign In */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full glass-card py-3 sm:py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-white/10 transition-colors disabled:opacity-50 text-sm sm:text-base"
              >
                <Chrome size={20} className="sm:w-6 sm:h-6" />
                <span>Continue with Google</span>
              </motion.button>

              {/* Toggle mode */}
              <p className="text-center text-sm sm:text-base text-soft-gray mt-6 sm:mt-8">
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                  className="text-neon-violet hover:underline font-medium"
                >
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
