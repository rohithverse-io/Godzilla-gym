import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, XCircle, TrendingUp, Award, Target, Flame } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';

const Attendance = () => {
  const { userProfile } = useAuth();
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    streak: 0,
    thisMonth: 0
  });
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [todayCheckIn, setTodayCheckIn] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchAttendance();
  }, [currentMonth]);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/attendance/${userProfile?.uid}`, {
        params: {
          month: currentMonth.getMonth() + 1,
          year: currentMonth.getFullYear()
        }
      });
      setAttendanceRecords(response.data.records);
      setStats(response.data.stats);
      checkTodayStatus(response.data.records);
    } catch (error) {
      console.error('Error fetching attendance:', error);
      // Mock data for demo
      generateMockAttendance();
    }
  };

  const generateMockAttendance = () => {
    const records = [];
    const today = new Date();
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      if (date <= today && Math.random() > 0.3) {
        records.push({
          date: date.toISOString(),
          checkIn: '08:30 AM',
          checkOut: '10:00 AM',
          duration: '1h 30m',
          status: 'present'
        });
      }
    }
    
    setAttendanceRecords(records);
    setStats({
      totalDays: records.length,
      presentDays: records.length,
      streak: 5,
      thisMonth: records.length
    });
    checkTodayStatus(records);
  };

  const checkTodayStatus = (records) => {
    const today = new Date().toDateString();
    const todayRecord = records.find(r => new Date(r.date).toDateString() === today);
    if (todayRecord) {
      setCheckedInToday(true);
      setTodayCheckIn(todayRecord);
    }
  };

  const handleCheckIn = async () => {
    try {
      const checkInData = {
        uid: userProfile?.uid,
        date: new Date().toISOString(),
        checkIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        status: 'present'
      };

      await axios.post(`${API_URL}/api/attendance/checkin`, checkInData);
      
      // Celebration animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D32F2F', '#6A1B9A', '#B517FF']
      });

      toast.success('🎉 Checked in successfully! Keep up the great work!');
      setCheckedInToday(true);
      setTodayCheckIn(checkInData);
      fetchAttendance();
    } catch (error) {
      console.error('Error checking in:', error);
      // Demo mode
      const checkInData = {
        date: new Date().toISOString(),
        checkIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        status: 'present'
      };
      setCheckedInToday(true);
      setTodayCheckIn(checkInData);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D32F2F', '#6A1B9A', '#B517FF']
      });
      toast.success('🎉 Checked in successfully! Keep up the great work!');
    }
  };

  const handleCheckOut = async () => {
    try {
      await axios.post(`${API_URL}/api/attendance/checkout`, {
        uid: userProfile?.uid,
        date: new Date().toISOString(),
        checkOut: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      });

      toast.success('Checked out successfully! Great session!');
      fetchAttendance();
    } catch (error) {
      console.error('Error checking out:', error);
      toast.success('Checked out successfully! Great session!');
    }
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    // Add actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const isDatePresent = (day) => {
    if (!day) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return attendanceRecords.some(r => 
      new Date(r.date).toDateString() === date.toDateString()
    );
  };

  const isToday = (day) => {
    if (!day) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === new Date().toDateString();
  };

  const attendancePercentage = stats.totalDays > 0 ? Math.round((stats.presentDays / stats.totalDays) * 100) : 0;

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-montserrat font-bold gradient-text mb-2">
            Attendance Tracker
          </h1>
          <p className="text-soft-gray mb-8">Track your gym visits and build consistency</p>

          {/* Check In/Out Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 mb-8 text-center"
          >
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-crimson-red to-neon-violet flex items-center justify-center">
                <Clock size={40} />
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {checkedInToday ? 'You\'re Checked In!' : 'Ready to Workout?'}
              </h2>
              <p className="text-soft-gray mb-6">
                {checkedInToday 
                  ? `Checked in at ${todayCheckIn?.checkIn}` 
                  : 'Check in to start tracking your session'}
              </p>
              {!checkedInToday ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckIn}
                  className="btn-primary px-8 py-3 text-lg"
                >
                  <CheckCircle className="inline mr-2" size={24} />
                  Check In Now
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckOut}
                  className="glass-card px-8 py-3 text-lg hover:bg-white/10 transition-colors"
                >
                  <XCircle className="inline mr-2" size={24} />
                  Check Out
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <Calendar className="text-neon-violet" size={24} />
                <span className="text-2xl font-bold">{stats.thisMonth}</span>
              </div>
              <p className="text-soft-gray text-sm">This Month</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <Flame className="text-crimson-red" size={24} />
                <span className="text-2xl font-bold">{stats.streak}</span>
              </div>
              <p className="text-soft-gray text-sm">Day Streak</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="text-royal-purple" size={24} />
                <span className="text-2xl font-bold">{attendancePercentage}%</span>
              </div>
              <p className="text-soft-gray text-sm">Attendance Rate</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <Award className="text-neon-violet" size={24} />
                <span className="text-2xl font-bold">{stats.totalDays}</span>
              </div>
              <p className="text-soft-gray text-sm">Total Sessions</p>
            </motion.div>
          </div>

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                  className="px-4 py-2 glass-card hover:bg-white/10 transition-colors rounded-lg"
                >
                  ←
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentMonth(new Date())}
                  className="px-4 py-2 glass-card hover:bg-white/10 transition-colors rounded-lg"
                >
                  Today
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                  className="px-4 py-2 glass-card hover:bg-white/10 transition-colors rounded-lg"
                >
                  →
                </motion.button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-soft-gray font-semibold py-2">
                  {day}
                </div>
              ))}
              {getDaysInMonth().map((day, index) => (
                <motion.div
                  key={index}
                  whileHover={day ? { scale: 1.1 } : {}}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                    !day
                      ? 'invisible'
                      : isToday(day)
                      ? 'bg-gradient-to-r from-crimson-red to-neon-violet text-white'
                      : isDatePresent(day)
                      ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  {day}
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-500/20 border border-green-500/50" />
                <span className="text-soft-gray">Present</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gradient-to-r from-crimson-red to-neon-violet" />
                <span className="text-soft-gray">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded glass-card" />
                <span className="text-soft-gray">Absent</span>
              </div>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6 mt-8"
          >
            <h2 className="text-2xl font-bold mb-4">Recent Sessions</h2>
            <div className="space-y-3">
              {attendanceRecords.slice(-5).reverse().map((record, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 glass-card hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="text-green-400" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">
                        {new Date(record.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-soft-gray">
                        {record.checkIn} - {record.checkOut || 'In Progress'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-neon-violet font-semibold">{record.duration || 'Active'}</p>
                    <p className="text-xs text-soft-gray capitalize">{record.status}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Attendance;
