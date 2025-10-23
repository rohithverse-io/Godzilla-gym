import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown,
  AlertCircle,
  CheckCircle,
  User,
  Calendar,
  Activity
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';

const Members = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const members = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john@example.com',
      image: '👨',
      plan: 'Pro',
      status: 'active',
      joinDate: '2024-01-15',
      lastWorkout: '2 hours ago',
      adherence: 92,
      progress: 'excellent',
      currentWeight: 78,
      goalWeight: 75,
      workoutsThisMonth: 18
    },
    {
      id: 2,
      name: 'Emily Johnson',
      email: 'emily@example.com',
      image: '👩',
      plan: 'Elite',
      status: 'active',
      joinDate: '2023-11-20',
      lastWorkout: '1 day ago',
      adherence: 88,
      progress: 'good',
      currentWeight: 62,
      goalWeight: 60,
      workoutsThisMonth: 16
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael@example.com',
      image: '👨‍🦱',
      plan: 'Basic',
      status: 'at-risk',
      joinDate: '2024-02-10',
      lastWorkout: '5 days ago',
      adherence: 45,
      progress: 'needs-attention',
      currentWeight: 92,
      goalWeight: 85,
      workoutsThisMonth: 6
    },
    {
      id: 4,
      name: 'Sarah Davis',
      email: 'sarah@example.com',
      image: '👩‍🦰',
      plan: 'Pro',
      status: 'active',
      joinDate: '2023-12-05',
      lastWorkout: '3 hours ago',
      adherence: 95,
      progress: 'excellent',
      currentWeight: 58,
      goalWeight: 56,
      workoutsThisMonth: 20
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david@example.com',
      image: '👨‍🦲',
      plan: 'Elite',
      status: 'active',
      joinDate: '2023-10-12',
      lastWorkout: '1 day ago',
      adherence: 90,
      progress: 'excellent',
      currentWeight: 85,
      goalWeight: 80,
      workoutsThisMonth: 19
    },
    {
      id: 6,
      name: 'Lisa Martinez',
      email: 'lisa@example.com',
      image: '👩‍🦱',
      plan: 'Pro',
      status: 'inactive',
      joinDate: '2024-01-08',
      lastWorkout: '2 weeks ago',
      adherence: 30,
      progress: 'needs-attention',
      currentWeight: 70,
      goalWeight: 65,
      workoutsThisMonth: 3
    }
  ];

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || member.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'at-risk': return 'text-yellow-400';
      case 'inactive': return 'text-red-400';
      default: return 'text-soft-gray';
    }
  };

  const getProgressColor = (progress) => {
    switch (progress) {
      case 'excellent': return 'from-green-400 to-emerald-600';
      case 'good': return 'from-blue-400 to-cyan-600';
      case 'needs-attention': return 'from-yellow-400 to-orange-600';
      default: return 'from-red-400 to-rose-600';
    }
  };

  const stats = [
    { label: 'Total Members', value: members.length, icon: User, color: 'from-crimson to-royal-purple' },
    { label: 'Active Members', value: members.filter(m => m.status === 'active').length, icon: CheckCircle, color: 'from-green-400 to-emerald-600' },
    { label: 'At Risk', value: members.filter(m => m.status === 'at-risk').length, icon: AlertCircle, color: 'from-yellow-400 to-orange-600' },
    { label: 'Avg Adherence', value: `${Math.round(members.reduce((acc, m) => acc + m.adherence, 0) / members.length)}%`, icon: Activity, color: 'from-neon-violet to-royal-purple' }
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
            Member <span className="gradient-text">Management</span>
          </h1>
          <p className="text-soft-gray">Monitor and manage your gym members</p>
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
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-soft-gray">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search members..."
                className="input-glass w-full pl-12"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'at-risk', 'inactive'].map((status) => (
                <motion.button
                  key={status}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterStatus(status)}
                  className={`px-6 py-3 rounded-lg whitespace-nowrap capitalize transition-all ${
                    filterStatus === status
                      ? 'bg-gradient-to-r from-crimson via-royal-purple to-neon-violet'
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  {status}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Members List */}
        <div className="space-y-4">
          {filteredMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 4 }}
              className="glass-card-hover p-6"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Member Info */}
                <div className="flex items-center gap-4 lg:w-1/4">
                  <div className="text-5xl">{member.image}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-soft-gray mb-1">{member.email}</p>
                    <span className={`text-sm font-medium ${getStatusColor(member.status)} capitalize`}>
                      {member.status}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="glass-card p-3 rounded-lg">
                    <p className="text-xs text-soft-gray mb-1">Plan</p>
                    <p className="font-bold text-neon-violet">{member.plan}</p>
                  </div>
                  <div className="glass-card p-3 rounded-lg">
                    <p className="text-xs text-soft-gray mb-1">Adherence</p>
                    <div className="flex items-center gap-2">
                      <p className="font-bold">{member.adherence}%</p>
                      {member.adherence >= 80 ? (
                        <TrendingUp size={16} className="text-green-400" />
                      ) : (
                        <TrendingDown size={16} className="text-red-400" />
                      )}
                    </div>
                  </div>
                  <div className="glass-card p-3 rounded-lg">
                    <p className="text-xs text-soft-gray mb-1">Workouts</p>
                    <p className="font-bold">{member.workoutsThisMonth} this month</p>
                  </div>
                  <div className="glass-card p-3 rounded-lg">
                    <p className="text-xs text-soft-gray mb-1">Last Active</p>
                    <p className="font-bold text-sm">{member.lastWorkout}</p>
                  </div>
                </div>

                {/* Progress */}
                <div className="lg:w-1/5">
                  <div className="glass-card p-4 rounded-lg">
                    <p className="text-xs text-soft-gray mb-2">Progress</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg font-bold">{member.currentWeight}kg</span>
                      <span className="text-soft-gray">→</span>
                      <span className="text-lg font-bold text-neon-violet">{member.goalWeight}kg</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${member.adherence}%` }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className={`h-full bg-gradient-to-r ${getProgressColor(member.progress)}`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Risk Indicator */}
              {member.status === 'at-risk' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 p-4 glass-card rounded-lg border border-yellow-400/30"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-yellow-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-yellow-400 mb-1">AI Risk Alert</p>
                      <p className="text-sm text-soft-gray">
                        Low adherence detected. Consider reaching out to re-engage this member.
                        Suggested action: Schedule a check-in call or offer a free training session.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-soft-gray">No members found matching your criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Members;
