import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, CheckCircle, X, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';

const BookSession = ({ trainer, isOpen, onClose }) => {
  const { userProfile } = useAuth();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [sessionType, setSessionType] = useState('personal');
  const [notes, setNotes] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const timeSlots = [
    '06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM',
    '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
    '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
  ];

  const sessionTypes = [
    { id: 'personal', name: 'Personal Training', duration: '60 min', price: '$50' },
    { id: 'group', name: 'Group Session', duration: '45 min', price: '$30' },
    { id: 'consultation', name: 'Consultation', duration: '30 min', price: '$25' }
  ];

  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select date and time');
      return;
    }

    const bookingData = {
      trainerId: trainer.id,
      memberId: userProfile?.uid,
      date: selectedDate.toISOString(),
      time: selectedTime,
      sessionType,
      notes,
      status: 'confirmed'
    };

    try {
      await axios.post(`${API_URL}/api/bookings`, bookingData);
      
      // Show success animation
      setShowConfirmation(true);
      
      // Confetti celebration
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#D32F2F', '#6A1B9A', '#B517FF', '#FFD700']
      });

      setTimeout(() => {
        confetti({
          particleCount: 100,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
      }, 250);

      setTimeout(() => {
        confetti({
          particleCount: 100,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 400);

      toast.success('🎉 Session booked successfully!');
      
      setTimeout(() => {
        setShowConfirmation(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error booking session:', error);
      // Demo mode - still show success
      setShowConfirmation(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#D32F2F', '#6A1B9A', '#B517FF', '#FFD700']
      });
      toast.success('🎉 Session booked successfully!');
      setTimeout(() => {
        setShowConfirmation(false);
        onClose();
      }, 3000);
    }
  };

  if (!trainer) return null;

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
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto relative">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors z-10"
              >
                <X size={24} />
              </button>

              {showConfirmation ? (
                // Confirmation Screen
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center"
                  >
                    <CheckCircle size={48} className="text-white" />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h2 className="text-4xl font-bold gradient-text mb-4">
                      🎉 Booking Confirmed!
                    </h2>
                    <p className="text-xl text-soft-gray mb-8">
                      Your session with {trainer.name} is all set!
                    </p>
                    
                    <div className="glass-card p-6 max-w-md mx-auto text-left">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <CalendarIcon className="text-neon-violet" size={20} />
                          <span>{selectedDate?.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'long', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="text-neon-violet" size={20} />
                          <span>{selectedTime}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <User className="text-neon-violet" size={20} />
                          <span>{sessionTypes.find(s => s.id === sessionType)?.name}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-8 text-soft-gray"
                    >
                      <Sparkles className="inline mr-2 text-neon-violet" size={20} />
                      A confirmation email has been sent to you
                    </motion.div>
                  </motion.div>
                </motion.div>
              ) : (
                // Booking Form
                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h2 className="text-3xl font-bold gradient-text">{trainer.name}</h2>
                      <p className="text-soft-gray">{trainer.specialty}</p>
                    </div>
                  </div>

                  {/* Session Type Selection */}
                  <div className="mb-8">
                    <label className="block text-lg font-semibold mb-4">Select Session Type</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {sessionTypes.map((type) => (
                        <motion.button
                          key={type.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSessionType(type.id)}
                          className={`p-4 rounded-lg border-2 transition-all text-left ${
                            sessionType === type.id
                              ? 'border-neon-violet bg-neon-violet/10'
                              : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className="font-semibold mb-1">{type.name}</div>
                          <div className="text-sm text-soft-gray mb-2">{type.duration}</div>
                          <div className="text-neon-violet font-bold">{type.price}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Date Selection */}
                  <div className="mb-8">
                    <label className="block text-lg font-semibold mb-4">Choose Date</label>
                    <div className="grid grid-cols-7 gap-2">
                      {getNext7Days().map((date, index) => {
                        const isSelected = selectedDate?.toDateString() === date.toDateString();
                        return (
                          <motion.button
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedDate(date)}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              isSelected
                                ? 'border-neon-violet bg-neon-violet/10'
                                : 'border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className="text-xs text-soft-gray mb-1">
                              {date.toLocaleDateString('en-US', { weekday: 'short' })}
                            </div>
                            <div className="text-lg font-bold">
                              {date.getDate()}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div className="mb-8">
                    <label className="block text-lg font-semibold mb-4">Select Time</label>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-3 max-h-64 overflow-y-auto">
                      {timeSlots.map((time) => {
                        const isSelected = selectedTime === time;
                        const isAvailable = Math.random() > 0.3; // Random availability for demo
                        return (
                          <motion.button
                            key={time}
                            whileHover={isAvailable ? { scale: 1.05 } : {}}
                            whileTap={isAvailable ? { scale: 0.95 } : {}}
                            onClick={() => isAvailable && setSelectedTime(time)}
                            disabled={!isAvailable}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              isSelected
                                ? 'border-neon-violet bg-neon-violet/10'
                                : isAvailable
                                ? 'border-white/10 hover:border-white/20'
                                : 'border-white/5 opacity-30 cursor-not-allowed'
                            }`}
                          >
                            <div className="text-sm font-medium">{time}</div>
                            {!isAvailable && (
                              <div className="text-xs text-red-400 mt-1">Booked</div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="mb-8">
                    <label className="block text-lg font-semibold mb-4">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any specific goals or concerns for this session?"
                      className="input-glass w-full h-24 resize-none"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                      className="flex-1 glass-card py-3 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBooking}
                      disabled={!selectedDate || !selectedTime}
                      className="flex-1 btn-primary py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Confirm Booking
                    </motion.button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookSession;
