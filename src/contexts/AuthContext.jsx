import { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Fetch user profile from MongoDB
        try {
          const response = await axios.get(`${API_URL}/api/users/${firebaseUser.uid}`);
          setUserProfile(response.data);
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signup = async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Create user profile in MongoDB with role
      const profileData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        role: userData.role || 'member', // Default to member
        name: userData.name || '',
        phone: userData.phone || '',
        joinDate: new Date().toISOString(),
        status: 'active',
        ...userData
      };

      const response = await axios.post(`${API_URL}/api/users`, profileData);
      setUserProfile(response.data);

      toast.success(`Account created successfully as ${profileData.role}!`);
      return userCredential.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      toast.success('Welcome back!');
      return userCredential.user;
    } catch (error) {
      toast.error('Invalid credentials');
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      
      // Check if user exists in MongoDB, if not create profile
      try {
        await axios.get(`${API_URL}/api/users/${result.user.uid}`);
      } catch (error) {
        if (error.response?.status === 404) {
          await axios.post(`${API_URL}/api/users`, {
            uid: result.user.uid,
            email: result.user.email,
            name: result.user.displayName,
            role: 'member'
          });
        }
      }

      toast.success('Signed in with Google!');
      return result.user;
    } catch (error) {
      toast.error('Google sign-in failed');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Logout failed');
      throw error;
    }
  };

  const value = {
    user,
    userProfile,
    signup,
    login,
    loginWithGoogle,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
