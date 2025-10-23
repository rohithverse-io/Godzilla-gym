import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  DollarSign,
  MessageSquare,
  Clock,
  Award,
  Activity
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import ThreeBackground from '../components/ThreeBackground';

const TrainerDashboard = () => {
  const { userProfile, user } = useAuth();

  // Mock data for trainer metrics
  const memberStats = [
    { month: 'Jan', active: 25, new: 5 },
    { month: 'Feb', active: 28, new: 7 },
    { month: 'Mar', active: 32, new: 6 },
    { month: 'Apr', active: 35, new: 8 },
    { month: 'May', active: 38, new: 4 },
    { month: 'Jun', active: 42, new: 9 },
  ];

  const sessionData = [
    { day: 'Mon', sessions: 8, revenue: 800 },
    { day: 'Tue', sessions: 10, revenue: 1000 },
    { day: 'Wed', sessions: 7, revenue: 700 },
    { day: 'Thu', sessions: 12, revenue: 1200 },
    { day: 'Fri', sessions: 9, revenue: 900 },
    { day: 'Sat', sessions: 15, revenue: 1500 },
    { day: 'Sun', sessions: 5, revenue: 500 },
  ];

  const metrics = [
    {
      icon: Users,
      label: 'Active Members',
      value: '42',
      change: '+9 this month',
      positive: true,
      gradient: 'from-crimson to-royal-purple'
    },
    {
      icon: Calendar,
      label: 'Sessions This Week',
      value: '66',
      change: '+12%',
      positive: true,
      gradient: 'from-royal-purple to-neon-violet'
    },
    {
      icon: DollarSign,
      label: 'Revenue',
      value: '$6,600',
      change: '+18%',
      positive: true,
      gradient: 'from-neon-violet to-crimson'
    },
    {
      icon: Award,
      label: 'Rating',
      value: '4.9',
      change: '128 reviews',
      positive: true,
      gradient: 'from-crimson to-neon-violet'
    }
  ];

  const upcomingSessions = [
    { time: '09:00 AM', member: 'John Doe', type: 'Personal Training', duration: '60 min' },
    { time: '11:00 AM', member: 'Sarah Smith', type: 'Strength Training', duration: '45 min' },
    { time: '02:00 PM', member: 'Mike Johnson', type: 'HIIT Session', duration: '30 min' },
    { time: '04:00 PM', member: 'Emily Davis', type: 'Yoga & Flexibility', duration: '60 min' },
  ];

  const recentActivity = [
    { action: 'New member joined', member: 'Alex Brown', time: '2 hours ago' },
    { action: 'Session completed', member: 'Lisa Wilson', time: '4 hours ago' },
    { action: 'Payment received', member: 'Tom Harris', time: '5 hours ago' },
    { action: 'Review posted', member: 'Rachel Green', time: '1 day ago' },
  ];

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
            Trainer Dashboard - <span className="gradient-text">{userProfile?.name || user?.email?.split('@')[0]}</span>
          </h1>
          <p className="text-soft-gray">Manage your members and track your performance</p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 glass-card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${metric.gradient}`}>
                  <metric.icon size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{metric.value}</div>
              <div className="text-sm text-soft-gray mb-2">{metric.label}</div>
              <div className={`text-sm ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                {metric.change}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Member Growth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-4">Member Growth</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={memberStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 10, 15, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="active" stroke="#B517FF" strokeWidth={2} />
                <Line type="monotone" dataKey="new" stroke="#D32F2F" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weekly Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold mb-4">Weekly Sessions</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sessionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#BDBDBD" />
                <YAxis stroke="#BDBDBD" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 10, 15, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sessions" fill="#6A1B9A" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Today's Schedule</h3>
              <Calendar size={20} className="text-neon-violet" />
            </div>
            <div className="space-y-3">
              {upcomingSessions.map((session, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-16 text-center">
                      <div className="text-sm font-bold text-neon-violet">{session.time}</div>
                      <div className="text-xs text-soft-gray">{session.duration}</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{session.member}</div>
                    <div className="text-sm text-soft-gray">{session.type}</div>
                  </div>
                  <Clock size={16} className="text-soft-gray" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Recent Activity</h3>
              <Activity size={20} className="text-neon-violet" />
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-neon-violet mt-2" />
                  <div className="flex-1">
                    <div className="font-medium">{activity.action}</div>
                    <div className="text-sm text-soft-gray">{activity.member}</div>
                  </div>
                  <div className="text-xs text-soft-gray">{activity.time}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;
