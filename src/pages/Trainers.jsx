import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  Star, 
  MessageCircle, 
  Calendar,
  Search,
  Filter,
  X,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';
import BookSession from './BookSession';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Trainers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingTrainer, setBookingTrainer] = useState(null);
  const navigate = useNavigate();

  const specialties = ['all', 'Strength', 'Cardio', 'Yoga', 'CrossFit', 'Nutrition'];

  const handleBookSession = (trainer) => {
    setBookingTrainer(trainer);
    setShowBooking(true);
    setSelectedTrainer(null);
  };

  const handleChat = (trainer) => {
    navigate('/chat');
    toast.success(`Opening chat with ${trainer.name}`);
  };

  const trainers = [
    {
      id: 1,
      name: 'Mike Johnson',
      image: '👨‍🦱',
      specialty: 'Strength',
      experience: '8 years',
      rating: 4.9,
      reviews: 234,
      certifications: ['NASM-CPT', 'CSCS', 'Nutrition Specialist'],
      bio: 'Specialized in strength training and muscle building. Helped 500+ clients achieve their goals.',
      availability: 'Mon, Wed, Fri',
      price: '$80/session'
    },
    {
      id: 2,
      name: 'Sarah Williams',
      image: '👩',
      specialty: 'Yoga',
      experience: '6 years',
      rating: 5.0,
      reviews: 189,
      certifications: ['RYT-500', 'Meditation Coach'],
      bio: 'Yoga and mindfulness expert. Focus on flexibility, balance, and mental wellness.',
      availability: 'Tue, Thu, Sat',
      price: '$70/session'
    },
    {
      id: 3,
      name: 'David Chen',
      image: '👨',
      specialty: 'CrossFit',
      experience: '10 years',
      rating: 4.8,
      reviews: 312,
      certifications: ['CrossFit Level 3', 'Olympic Lifting'],
      bio: 'High-intensity functional fitness specialist. Former competitive athlete.',
      availability: 'Mon-Sat',
      price: '$90/session'
    },
    {
      id: 4,
      name: 'Emma Davis',
      image: '👩‍🦰',
      specialty: 'Cardio',
      experience: '5 years',
      rating: 4.9,
      reviews: 156,
      certifications: ['ACE-CPT', 'Running Coach'],
      bio: 'Endurance and cardio specialist. Marathon runner with proven training methods.',
      availability: 'Mon, Wed, Fri, Sun',
      price: '$75/session'
    },
    {
      id: 5,
      name: 'Alex Rodriguez',
      image: '👨‍🦲',
      specialty: 'Nutrition',
      experience: '7 years',
      rating: 4.9,
      reviews: 201,
      certifications: ['Registered Dietitian', 'Sports Nutritionist'],
      bio: 'Nutrition and meal planning expert. Personalized diet strategies for optimal performance.',
      availability: 'Tue, Thu',
      price: '$85/session'
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      image: '👩‍🦱',
      specialty: 'Strength',
      experience: '9 years',
      rating: 5.0,
      reviews: 278,
      certifications: ['NSCA-CPT', 'Powerlifting Coach'],
      bio: 'Powerlifting and strength training specialist. Multiple competition wins.',
      availability: 'Mon-Fri',
      price: '$95/session'
    }
  ];

  const filteredTrainers = trainers.filter(trainer => {
    const matchesSearch = trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainer.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || trainer.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-montserrat font-bold mb-4">
            Expert <span className="gradient-text">Trainers</span>
          </h1>
          <p className="text-xl text-soft-gray">
            Connect with certified professionals who will guide your fitness journey
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search trainers..."
                className="input-glass w-full pl-12"
              />
            </div>

            {/* Filter */}
            <div className="flex gap-2 overflow-x-auto">
              {specialties.map((specialty) => (
                <motion.button
                  key={specialty}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedSpecialty(specialty)}
                  className={`px-6 py-3 rounded-lg whitespace-nowrap transition-all ${
                    selectedSpecialty === specialty
                      ? 'bg-gradient-to-r from-crimson via-royal-purple to-neon-violet'
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  {specialty}
                </motion.button>
              ))}
            </div>
          </div>

          {/* AI Trainer Finder */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-4 w-full glass-card py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles size={20} className="text-neon-violet" />
            <span>AI Trainer Finder - Find Your Perfect Match</span>
          </motion.button>
        </motion.div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedTrainer(trainer)}
              className="glass-card-hover p-6 cursor-pointer"
            >
              {/* Trainer Image */}
              <div className="text-center mb-4">
                <div className="text-7xl mb-3">{trainer.image}</div>
                <h3 className="text-xl font-bold mb-1">{trainer.name}</h3>
                <p className="text-neon-violet font-medium">{trainer.specialty}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${
                        i < Math.floor(trainer.rating)
                          ? 'fill-neon-violet text-neon-violet'
                          : 'text-soft-gray'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-soft-gray">
                  {trainer.rating} ({trainer.reviews} reviews)
                </span>
              </div>

              {/* Experience */}
              <div className="glass-card p-3 rounded-lg mb-4 text-center">
                <p className="text-sm text-soft-gray">Experience</p>
                <p className="font-bold">{trainer.experience}</p>
              </div>

              {/* Certifications */}
              <div className="flex flex-wrap gap-2 mb-4">
                {trainer.certifications.map((cert, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 glass-card rounded-full"
                  >
                    {cert}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="text-center">
                <span className="text-2xl font-bold gradient-text">{trainer.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTrainers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-soft-gray">No trainers found matching your criteria</p>
          </motion.div>
        )}
      </div>

      {/* Trainer Detail Modal */}
      <AnimatePresence>
        {selectedTrainer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrainer(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="glass-card w-full max-w-2xl p-8 relative max-h-[90vh] overflow-y-auto">
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>

                {/* Trainer Info */}
                <div className="text-center mb-6">
                  <div className="text-8xl mb-4">{selectedTrainer.image}</div>
                  <h2 className="text-3xl font-bold mb-2">{selectedTrainer.name}</h2>
                  <p className="text-xl text-neon-violet mb-4">{selectedTrainer.specialty} Specialist</p>
                  
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={`${
                            i < Math.floor(selectedTrainer.rating)
                              ? 'fill-neon-violet text-neon-violet'
                              : 'text-soft-gray'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-soft-gray">
                      {selectedTrainer.rating} ({selectedTrainer.reviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Bio */}
                <div className="glass-card p-6 mb-6">
                  <h3 className="text-xl font-bold mb-3">About</h3>
                  <p className="text-soft-gray leading-relaxed">{selectedTrainer.bio}</p>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="glass-card p-4">
                    <p className="text-sm text-soft-gray mb-1">Experience</p>
                    <p className="font-bold">{selectedTrainer.experience}</p>
                  </div>
                  <div className="glass-card p-4">
                    <p className="text-sm text-soft-gray mb-1">Price</p>
                    <p className="font-bold gradient-text">{selectedTrainer.price}</p>
                  </div>
                  <div className="glass-card p-4 md:col-span-2">
                    <p className="text-sm text-soft-gray mb-1">Availability</p>
                    <p className="font-bold">{selectedTrainer.availability}</p>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrainer.certifications.map((cert, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-2 px-4 py-2 glass-card rounded-lg"
                      >
                        <CheckCircle size={16} className="text-neon-violet" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleBookSession(selectedTrainer)}
                    className="flex-1 btn-primary py-4 flex items-center justify-center gap-2"
                  >
                    <Calendar size={20} />
                    <span>Book Session</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChat(selectedTrainer)}
                    className="flex-1 glass-card py-4 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    <span>Chat</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <BookSession 
        trainer={bookingTrainer}
        isOpen={showBooking}
        onClose={() => {
          setShowBooking(false);
          setBookingTrainer(null);
        }}
      />
    </div>
  );
};

export default Trainers;
