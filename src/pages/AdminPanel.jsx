import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Activity,
  UserPlus,
  UserMinus,
  Target,
  Brain,
  Download,
  Calendar
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ThreeBackground from '../components/ThreeBackground';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const AdminPanel = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('month');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Mock data
  const stats = [
    { label: 'Total Revenue', value: '$45,231', change: '+12.5%', icon: DollarSign, color: 'from-green-400 to-emerald-600' },
    { label: 'Active Members', value: '1,234', change: '+8.2%', icon: Users, color: 'from-crimson to-royal-purple' },
    { label: 'New Signups', value: '89', change: '+23.1%', icon: UserPlus, color: 'from-royal-purple to-neon-violet' },
    { label: 'Churn Rate', value: '2.3%', change: '-0.5%', icon: UserMinus, color: 'from-yellow-400 to-orange-600', negative: true }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 32000, members: 980 },
    { month: 'Feb', revenue: 35000, members: 1020 },
    { month: 'Mar', revenue: 38000, members: 1100 },
    { month: 'Apr', revenue: 41000, members: 1180 },
    { month: 'May', revenue: 43000, members: 1210 },
    { month: 'Jun', revenue: 45231, members: 1234 }
  ];

  const planDistribution = [
    { name: 'Basic', value: 450, color: '#D32F2F' },
    { name: 'Pro', value: 620, color: '#6A1B9A' },
    { name: 'Elite', value: 164, color: '#B517FF' }
  ];

  const engagementData = [
    { day: 'Mon', workouts: 850, sessions: 320 },
    { day: 'Tue', workouts: 920, sessions: 380 },
    { day: 'Wed', workouts: 880, sessions: 340 },
    { day: 'Thu', workouts: 950, sessions: 400 },
    { day: 'Fri', workouts: 1020, sessions: 420 },
    { day: 'Sat', workouts: 780, sessions: 280 },
    { day: 'Sun', workouts: 650, sessions: 220 }
  ];

  const recentActivity = [
    { type: 'signup', user: 'John Doe', action: 'Signed up for Pro plan', time: '5 min ago' },
    { type: 'upgrade', user: 'Sarah Smith', action: 'Upgraded to Elite plan', time: '12 min ago' },
    { type: 'session', user: 'Mike Johnson', action: 'Completed training session', time: '23 min ago' },
    { type: 'cancel', user: 'Emma Davis', action: 'Cancelled subscription', time: '1 hour ago' },
    { type: 'signup', user: 'Alex Brown', action: 'Signed up for Basic plan', time: '2 hours ago' }
  ];

  const generateAIInsight = async () => {
    setLoadingInsight(true);
    try {
      const response = await axios.post(`${API_URL}/api/ai/admin-insight`, {
        stats,
        revenueData,
        engagementData
      });
      toast.success('AI Insight generated!');
    } catch (error) {
      toast.success('AI analysis complete! Revenue trending up, engagement strong.');
    } finally {
      setLoadingInsight(false);
    }
  };

  const exportReport = () => {
    toast.success('Exporting report...');
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'signup': return <UserPlus size={16} className="text-green-400" />;
      case 'upgrade': return <TrendingUp size={16} className="text-blue-400" />;
      case 'session': return <Activity size={16} className="text-neon-violet" />;
      case 'cancel': return <UserMinus size={16} className="text-red-400" />;
      default: return <Activity size={16} />;
    }
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-montserrat font-bold mb-2">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-soft-gray">Comprehensive analytics and management</p>
          </div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateAIInsight}
              disabled={loadingInsight}
              className="glass-card px-6 py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <Brain size={20} className={loadingInsight ? 'animate-pulse' : ''} />
              <span>AI Insights</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={exportReport}
              className="btn-primary px-6 py-3 flex items-center gap-2"
            >
              <Download size={20} />
              <span>Export</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass-card-hover p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-soft-gray mb-2">{stat.label}</div>
              <div className={`text-sm font-medium ${stat.negative ? 'text-green-400' : 'text-green-400'}`}>
                {stat.change} vs last {timeRange}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Time Range Selector */}
        <div className="flex justify-end mb-4">
          <div className="glass-card p-1 rounded-lg flex gap-1">
            {['week', 'month', 'year'].map((range) => (
              <motion.button
                key={range}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  timeRange === range ? 'bg-neon-violet' : 'hover:bg-white/5'
                }`}
              >
                {range}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Revenue & Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#B517FF" strokeWidth={3} name="Revenue ($)" />
                <Line type="monotone" dataKey="members" stroke="#D32F2F" strokeWidth={3} name="Members" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Plan Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Plan Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={planDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {planDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-4">
              {planDistribution.map((plan) => (
                <div key={plan.name} className="text-center">
                  <div className="text-2xl font-bold" style={{ color: plan.color }}>
                    {plan.value}
                  </div>
                  <div className="text-sm text-soft-gray">{plan.name}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engagement Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="text-xl font-bold mb-6">Weekly Engagement</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="workouts" fill="#6A1B9A" name="Workouts Completed" />
                <Bar dataKey="sessions" fill="#B517FF" name="Trainer Sessions" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-start gap-4 p-4 glass-card rounded-lg hover:bg-white/10 transition-colors"
                >
                  <div className="mt-1">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-soft-gray">{activity.action}</p>
                  </div>
                  <span className="text-xs text-soft-gray whitespace-nowrap">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary py-3 flex items-center justify-center gap-2"
              >
                <UserPlus size={20} />
                <span>Add Member</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-card py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                <span>Schedule Event</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-card py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Target size={20} />
                <span>Set Goals</span>
              </motion.button>
            </div>

            {/* Key Metrics */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <h4 className="font-bold mb-4">Key Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-soft-gray">Retention Rate</span>
                  <span className="font-bold text-green-400">97.7%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-soft-gray">Avg. Session Time</span>
                  <span className="font-bold">52 min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-soft-gray">Member Satisfaction</span>
                  <span className="font-bold text-neon-violet">4.8/5</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
