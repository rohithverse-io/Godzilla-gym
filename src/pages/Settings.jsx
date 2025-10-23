import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Globe,
  Camera,
  Save,
  Chrome
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const [profileData, setProfileData] = useState({
    name: userProfile?.name || '',
    email: user?.email || '',
    phone: userProfile?.phone || '',
    bio: userProfile?.bio || ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailWorkout: true,
    emailProgress: true,
    emailTrainer: true,
    pushWorkout: true,
    pushProgress: false,
    pushTrainer: true
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    toast.success('Profile updated successfully!');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    toast.success('Password changed successfully!');
  };

  const handleNotificationToggle = (key) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    toast.success('Notification settings updated!');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Mail },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-montserrat font-bold mb-2">
            <span className="gradient-text">Settings</span>
          </h1>
          <p className="text-soft-gray">Manage your account preferences and settings</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass-card p-4 space-y-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-crimson via-royal-purple to-neon-violet'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <tab.icon size={20} />
                  <span className="font-medium">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Profile Information</h2>

                {/* Avatar */}
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-crimson via-royal-purple to-neon-violet flex items-center justify-center text-4xl">
                      👤
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-neon-violet flex items-center justify-center"
                    >
                      <Camera size={16} />
                    </motion.button>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{profileData.name || 'User'}</h3>
                    <p className="text-soft-gray">{profileData.email}</p>
                  </div>
                </div>

                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        className="input-glass w-full"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        className="input-glass w-full"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      rows={4}
                      className="input-glass w-full resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="btn-primary px-8 py-3 flex items-center gap-2"
                  >
                    <Save size={20} />
                    <span>Save Changes</span>
                  </motion.button>
                </form>
              </motion.div>
            )}

            {/* Account Tab */}
            {activeTab === 'account' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Account Settings</h2>

                <div className="space-y-6">
                  <div className="glass-card p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Mail size={24} className="text-neon-violet" />
                        <div>
                          <h3 className="font-bold">Email Address</h3>
                          <p className="text-sm text-soft-gray">{user?.email}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass-card px-4 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm"
                      >
                        Change
                      </motion.button>
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Chrome size={24} className="text-neon-violet" />
                        <div>
                          <h3 className="font-bold">Google Account</h3>
                          <p className="text-sm text-soft-gray">
                            {user?.providerData?.[0]?.providerId === 'google.com' ? 'Connected' : 'Not connected'}
                          </p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass-card px-4 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm"
                      >
                        {user?.providerData?.[0]?.providerId === 'google.com' ? 'Disconnect' : 'Connect'}
                      </motion.button>
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-lg border border-red-400/30">
                    <h3 className="font-bold text-red-400 mb-2">Danger Zone</h3>
                    <p className="text-sm text-soft-gray mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                    >
                      Delete Account
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Security Settings</h2>

                <form onSubmit={handlePasswordChange} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Current Password</label>
                    <input
                      type="password"
                      className="input-glass w-full"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">New Password</label>
                    <input
                      type="password"
                      className="input-glass w-full"
                      placeholder="Enter new password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="input-glass w-full"
                      placeholder="Confirm new password"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="btn-primary px-8 py-3 flex items-center gap-2"
                  >
                    <Lock size={20} />
                    <span>Update Password</span>
                  </motion.button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <h3 className="font-bold mb-4">Two-Factor Authentication</h3>
                  <p className="text-soft-gray mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="glass-card px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Enable 2FA
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold mb-4">Email Notifications</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'emailWorkout', label: 'Workout reminders', desc: 'Get notified about upcoming workouts' },
                        { key: 'emailProgress', label: 'Progress updates', desc: 'Weekly progress summaries' },
                        { key: 'emailTrainer', label: 'Trainer messages', desc: 'Messages from your trainer' }
                      ].map((item) => (
                        <div key={item.key} className="glass-card p-4 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="font-medium">{item.label}</p>
                            <p className="text-sm text-soft-gray">{item.desc}</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleNotificationToggle(item.key)}
                            className={`w-12 h-6 rounded-full transition-colors ${
                              notificationSettings[item.key] ? 'bg-neon-violet' : 'bg-white/10'
                            }`}
                          >
                            <motion.div
                              animate={{ x: notificationSettings[item.key] ? 24 : 2 }}
                              className="w-5 h-5 bg-white rounded-full"
                            />
                          </motion.button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold mb-4">Push Notifications</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'pushWorkout', label: 'Workout reminders', desc: 'Mobile push notifications' },
                        { key: 'pushProgress', label: 'Progress updates', desc: 'Achievement notifications' },
                        { key: 'pushTrainer', label: 'Trainer messages', desc: 'Instant message alerts' }
                      ].map((item) => (
                        <div key={item.key} className="glass-card p-4 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="font-medium">{item.label}</p>
                            <p className="text-sm text-soft-gray">{item.desc}</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleNotificationToggle(item.key)}
                            className={`w-12 h-6 rounded-full transition-colors ${
                              notificationSettings[item.key] ? 'bg-neon-violet' : 'bg-white/10'
                            }`}
                          >
                            <motion.div
                              animate={{ x: notificationSettings[item.key] ? 24 : 2 }}
                              className="w-5 h-5 bg-white rounded-full"
                            />
                          </motion.button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
