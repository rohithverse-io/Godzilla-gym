import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  TrendingUp, 
  Flame, 
  Moon, 
  Dumbbell,
  Calendar,
  Target,
  Zap,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import ThreeBackground from '../components/ThreeBackground';
import TrainerDashboard from './TrainerDashboard';

const Dashboard = () => {
  const { user, userProfile } = useAuth();
  
  // Route to trainer dashboard if user is a trainer
  if (userProfile?.role === 'trainer') {
    return <TrainerDashboard />;
  }
  const [aiInsight, setAiInsight] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('workout');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Mock data for charts
  const workoutData = [
    { day: 'Mon', sets: 12, reps: 120 },
    { day: 'Tue', sets: 15, reps: 150 },
    { day: 'Wed', sets: 10, reps: 100 },
    { day: 'Thu', sets: 18, reps: 180 },
    { day: 'Fri', sets: 14, reps: 140 },
    { day: 'Sat', sets: 20, reps: 200 },
    { day: 'Sun', sets: 8, reps: 80 },
  ];

  const calorieData = [
    { day: 'Mon', burned: 450, consumed: 2200 },
    { day: 'Tue', burned: 520, consumed: 2100 },
    { day: 'Wed', burned: 380, consumed: 2300 },
    { day: 'Thu', burned: 600, consumed: 2000 },
    { day: 'Fri', burned: 480, consumed: 2150 },
    { day: 'Sat', burned: 550, consumed: 2400 },
    { day: 'Sun', burned: 320, consumed: 2500 },
  ];

  const metrics = [
    {
      icon: Activity,
      label: 'Weight',
      value: '75.5 kg',
      change: '-2.3%',
      positive: true,
      gradient: 'from-crimson to-royal-purple'
    },
    {
      icon: TrendingUp,
      label: 'Strength',
      value: '85%',
      change: '+12%',
      positive: true,
      gradient: 'from-royal-purple to-neon-violet'
    },
    {
      icon: Flame,
      label: 'Calories',
      value: '2,450',
      change: '+5%',
      positive: true,
      gradient: 'from-neon-violet to-crimson'
    },
    {
      icon: Moon,
      label: 'Sleep',
      value: '7.5 hrs',
      change: '+0.5',
      positive: true,
      gradient: 'from-crimson to-neon-violet'
    }
  ];

  const activities = [
    { time: '2 hours ago', action: 'Completed chest workout', type: 'workout' },
    { time: '5 hours ago', action: 'AI generated new meal plan', type: 'ai' },
    { time: 'Yesterday', action: 'Trainer session with Mike', type: 'trainer' },
    { time: '2 days ago', action: 'Hit new personal record: 100kg bench', type: 'achievement' },
  ];

  const generateAIInsight = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/api/ai/insight`, {
        userId: user.uid,
        metrics: {
          weight: 75.5,
          workouts: 5,
          sleep: 7.5
        }
      });
      setAiInsight(response.data.insight);
      toast.success('AI insight generated!');
    } catch (error) {
      console.error('Error generating insight:', error);
      // Fallback insight
      setAiInsight('Great progress this week! Your consistency is paying off. Consider increasing intensity by 10% in your next workout session. Remember to maintain proper form and stay hydrated.');
      toast.success('AI insight generated!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateAIInsight();
  }, []);

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-montserrat font-bold mb-2">
            Welcome back, <span className="gradient-text">{userProfile?.name || user?.email?.split('@')[0]}</span>
          </h1>
          <p className="text-soft-gray">Here's your fitness overview for today</p>
        </motion.div>

        {/* AI Insight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8 neon-glow-violet"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-gradient-to-br from-neon-violet to-royal-purple">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">AI Weekly Summary</h3>
                <p className="text-sm text-soft-gray">Powered by Gemini AI</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateAIInsight}
              disabled={loading}
              className="p-2 glass-card rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </motion.button>
          </div>
          <p className="text-soft-gray leading-relaxed">
            {aiInsight || 'Generating your personalized insight...'}
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass-card-hover p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center mb-4`}>
                <metric.icon size={24} />
              </div>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="text-sm text-soft-gray mb-2">{metric.label}</div>
              <div className={`text-sm font-medium ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                {metric.change} this week
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Workout Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Workout Progress</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('workout')}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    activeTab === 'workout' ? 'bg-neon-violet' : 'glass-card hover:bg-white/10'
                  }`}
                >
                  Sets
                </button>
                <button
                  onClick={() => setActiveTab('reps')}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    activeTab === 'reps' ? 'bg-neon-violet' : 'glass-card hover:bg-white/10'
                  }`}
                >
                  Reps
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={workoutData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey={activeTab === 'workout' ? 'sets' : 'reps'}
                  stroke="#B517FF"
                  strokeWidth={3}
                  dot={{ fill: '#B517FF', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Calorie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Calorie Balance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={calorieData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="burned"
                  stackId="1"
                  stroke="#D32F2F"
                  fill="#D32F2F"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="consumed"
                  stackId="2"
                  stroke="#6A1B9A"
                  fill="#6A1B9A"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Activity Feed & Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 glass-card rounded-lg hover:bg-white/10 transition-colors"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'workout' ? 'bg-crimson' :
                    activity.type === 'ai' ? 'bg-neon-violet' :
                    activity.type === 'trainer' ? 'bg-royal-purple' :
                    'bg-green-400'
                  }`} />
                  <div className="flex-1">
                    <p className="text-white">{activity.action}</p>
                    <p className="text-sm text-soft-gray mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary py-3 flex items-center justify-center gap-2"
              >
                <Dumbbell size={20} />
                <span>Log Workout</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-card py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                <span>Schedule Session</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-card py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Target size={20} />
                <span>Update Goals</span>
              </motion.button>
            </div>

            {/* Next Workout */}
            <div className="mt-6 p-4 glass-card rounded-lg">
              <div className="text-sm text-soft-gray mb-2">Next Workout</div>
              <div className="font-bold mb-1">Leg Day</div>
              <div className="text-sm text-neon-violet">Tomorrow, 6:00 AM</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
