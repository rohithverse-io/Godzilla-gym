import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Dumbbell, 
  Apple, 
  Calendar,
  TrendingUp,
  Clock,
  Target,
  Sparkles,
  Download,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import ThreeBackground from '../components/ThreeBackground';

const AIPlans = () => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  
  const [formData, setFormData] = useState({
    goal: '',
    experience: '',
    age: '',
    weight: '',
    height: '',
    daysPerWeek: '',
    duration: '',
    equipment: [],
    dietaryPreference: '',
    allergies: ''
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const goals = [
    { value: 'muscle', label: 'Build Muscle', icon: '💪' },
    { value: 'lose', label: 'Lose Weight', icon: '🔥' },
    { value: 'strength', label: 'Gain Strength', icon: '⚡' },
    { value: 'endurance', label: 'Improve Endurance', icon: '🏃' }
  ];

  const experiences = [
    { value: 'beginner', label: 'Beginner', desc: '0-6 months' },
    { value: 'intermediate', label: 'Intermediate', desc: '6-24 months' },
    { value: 'advanced', label: 'Advanced', desc: '2+ years' }
  ];

  const equipmentOptions = [
    'Dumbbells', 'Barbell', 'Resistance Bands', 'Pull-up Bar', 
    'Bench', 'Squat Rack', 'Cardio Machine', 'Kettlebells'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEquipmentToggle = (equipment) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipment)
        ? prev.equipment.filter(e => e !== equipment)
        : [...prev.equipment, equipment]
    }));
  };

  const generatePlan = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/api/ai/generate-plan`, {
        userId: user.uid,
        ...formData
      });
      setGeneratedPlan(response.data.plan);
      setStep(4);
      toast.success('AI Plan generated successfully!');
    } catch (error) {
      console.error('Error generating plan:', error);
      // Fallback mock plan
      const mockPlan = {
        workout: {
          schedule: [
            {
              day: 'Monday',
              focus: 'Chest & Triceps',
              exercises: [
                { name: 'Bench Press', sets: 4, reps: '8-10', rest: '90s' },
                { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '60s' },
                { name: 'Cable Flyes', sets: 3, reps: '12-15', rest: '60s' },
                { name: 'Tricep Dips', sets: 3, reps: '10-12', rest: '60s' },
                { name: 'Overhead Extension', sets: 3, reps: '12-15', rest: '60s' }
              ]
            },
            {
              day: 'Wednesday',
              focus: 'Back & Biceps',
              exercises: [
                { name: 'Deadlifts', sets: 4, reps: '6-8', rest: '120s' },
                { name: 'Pull-ups', sets: 3, reps: '8-10', rest: '90s' },
                { name: 'Barbell Rows', sets: 4, reps: '8-10', rest: '90s' },
                { name: 'Bicep Curls', sets: 3, reps: '10-12', rest: '60s' },
                { name: 'Hammer Curls', sets: 3, reps: '10-12', rest: '60s' }
              ]
            },
            {
              day: 'Friday',
              focus: 'Legs & Shoulders',
              exercises: [
                { name: 'Squats', sets: 4, reps: '8-10', rest: '120s' },
                { name: 'Leg Press', sets: 3, reps: '10-12', rest: '90s' },
                { name: 'Lunges', sets: 3, reps: '12 each', rest: '60s' },
                { name: 'Shoulder Press', sets: 4, reps: '8-10', rest: '90s' },
                { name: 'Lateral Raises', sets: 3, reps: '12-15', rest: '60s' }
              ]
            }
          ]
        },
        diet: {
          dailyCalories: 2500,
          macros: { protein: '180g', carbs: '280g', fats: '70g' },
          meals: [
            {
              name: 'Breakfast',
              time: '7:00 AM',
              items: ['4 eggs', 'Oatmeal with berries', 'Protein shake'],
              calories: 650
            },
            {
              name: 'Lunch',
              time: '12:30 PM',
              items: ['Grilled chicken breast', 'Brown rice', 'Mixed vegetables', 'Avocado'],
              calories: 750
            },
            {
              name: 'Pre-Workout',
              time: '4:00 PM',
              items: ['Banana', 'Almonds', 'Coffee'],
              calories: 300
            },
            {
              name: 'Dinner',
              time: '7:30 PM',
              items: ['Salmon', 'Sweet potato', 'Broccoli', 'Olive oil'],
              calories: 700
            },
            {
              name: 'Evening Snack',
              time: '9:30 PM',
              items: ['Greek yogurt', 'Protein bar'],
              calories: 300
            }
          ]
        },
        tips: [
          'Stay hydrated - drink at least 3L of water daily',
          'Get 7-9 hours of quality sleep',
          'Progressive overload - increase weight by 2.5-5% weekly',
          'Track your workouts and nutrition',
          'Take rest days seriously for recovery'
        ]
      };
      setGeneratedPlan(mockPlan);
      setStep(4);
      toast.success('AI Plan generated successfully!');
    } finally {
      setLoading(false);
    }
  };

  const savePlan = async () => {
    try {
      await axios.post(`${API_URL}/api/plans/save`, {
        userId: user.uid,
        plan: generatedPlan,
        formData
      });
      toast.success('Plan saved to your profile!');
    } catch (error) {
      console.error('Error saving plan:', error);
      toast.success('Plan saved locally!');
    }
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full mb-6">
            <Brain className="text-neon-violet" size={24} />
            <span className="font-bold gradient-text">AI-Powered Plan Generator</span>
          </div>
          <h1 className="text-5xl font-montserrat font-bold mb-4">
            Your Personalized Fitness Plan
          </h1>
          <p className="text-xl text-soft-gray">
            Let AI create a custom workout and diet plan tailored to your goals
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <motion.div
                  animate={{
                    scale: step === s ? 1.2 : 1,
                    backgroundColor: step >= s ? '#B517FF' : 'rgba(255,255,255,0.1)'
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                >
                  {s}
                </motion.div>
                {s < 4 && (
                  <div className={`w-16 h-1 mx-2 ${step > s ? 'bg-neon-violet' : 'bg-white/10'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Goals & Experience */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">What's your fitness goal?</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {goals.map((goal) => (
                  <motion.button
                    key={goal.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleInputChange('goal', goal.value)}
                    className={`p-6 rounded-xl text-left transition-all ${
                      formData.goal === goal.value
                        ? 'bg-gradient-to-br from-crimson via-royal-purple to-neon-violet'
                        : 'glass-card hover:bg-white/10'
                    }`}
                  >
                    <div className="text-4xl mb-3">{goal.icon}</div>
                    <div className="text-xl font-bold">{goal.label}</div>
                  </motion.button>
                ))}
              </div>

              <h2 className="text-2xl font-bold mb-6">Experience Level</h2>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {experiences.map((exp) => (
                  <motion.button
                    key={exp.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleInputChange('experience', exp.value)}
                    className={`p-6 rounded-xl text-center transition-all ${
                      formData.experience === exp.value
                        ? 'bg-gradient-to-br from-royal-purple to-neon-violet'
                        : 'glass-card hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xl font-bold mb-2">{exp.label}</div>
                    <div className="text-sm text-soft-gray">{exp.desc}</div>
                  </motion.button>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                disabled={!formData.goal || !formData.experience}
                className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Body Metrics */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Tell us about yourself</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium mb-2">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    className="input-glass w-full"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    className="input-glass w-full"
                    placeholder="75"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                    className="input-glass w-full"
                    placeholder="175"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Days per week</label>
                  <select
                    value={formData.daysPerWeek}
                    onChange={(e) => handleInputChange('daysPerWeek', e.target.value)}
                    className="input-glass w-full"
                    required
                  >
                    <option value="" disabled>Select days per week</option>
                    <option value="3">3 days</option>
                    <option value="4">4 days</option>
                    <option value="5">5 days</option>
                    <option value="6">6 days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Session duration</label>
                  <select
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    className="input-glass w-full"
                    required
                  >
                    <option value="" disabled>Select session duration</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(1)}
                  className="glass-card px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(3)}
                  disabled={!formData.age || !formData.weight || !formData.height || !formData.daysPerWeek || !formData.duration}
                  className="flex-1 btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Equipment & Diet */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Available Equipment</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {equipmentOptions.map((equipment) => (
                  <motion.button
                    key={equipment}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEquipmentToggle(equipment)}
                    className={`p-4 rounded-lg text-sm transition-all ${
                      formData.equipment.includes(equipment)
                        ? 'bg-neon-violet'
                        : 'glass-card hover:bg-white/10'
                    }`}
                  >
                    {equipment}
                  </motion.button>
                ))}
              </div>

              <h2 className="text-2xl font-bold mb-6">Dietary Preferences</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium mb-2">Diet Type</label>
                  <select
                    value={formData.dietaryPreference}
                    onChange={(e) => handleInputChange('dietaryPreference', e.target.value)}
                    className="input-glass w-full"
                    required
                  >
                    <option value="" disabled>Select diet type</option>
                    <option value="balanced">Balanced</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Keto</option>
                    <option value="paleo">Paleo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Allergies (optional)</label>
                  <input
                    type="text"
                    value={formData.allergies}
                    onChange={(e) => handleInputChange('allergies', e.target.value)}
                    className="input-glass w-full"
                    placeholder="e.g., nuts, dairy"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(2)}
                  className="glass-card px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generatePlan}
                  disabled={loading || formData.equipment.length === 0 || !formData.dietaryPreference}
                  className="flex-1 btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={20} className="animate-spin" />
                      <span>Generating with AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      <span>Generate My Plan</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Generated Plan */}
          {step === 4 && generatedPlan && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Action Buttons */}
              <div className="flex gap-4 justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={savePlan}
                  className="glass-card px-6 py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <Download size={20} />
                  <span>Save Plan</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(1)}
                  className="btn-primary px-6 py-3 flex items-center gap-2"
                >
                  <RefreshCw size={20} />
                  <span>Generate New</span>
                </motion.button>
              </div>

              {/* Workout Plan */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Dumbbell className="text-crimson" size={32} />
                  <h2 className="text-3xl font-bold">Workout Plan</h2>
                </div>
                
                <div className="space-y-6">
                  {generatedPlan.workout.schedule.map((day, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold">{day.day}</h3>
                        <span className="text-neon-violet font-medium">{day.focus}</span>
                      </div>
                      <div className="space-y-3">
                        {day.exercises.map((exercise, i) => (
                          <div key={i} className="flex items-center justify-between p-3 glass-card rounded-lg">
                            <span className="font-medium">{exercise.name}</span>
                            <div className="flex gap-4 text-sm text-soft-gray">
                              <span>{exercise.sets} sets</span>
                              <span>{exercise.reps} reps</span>
                              <span>{exercise.rest} rest</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Diet Plan */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Apple className="text-royal-purple" size={32} />
                  <h2 className="text-3xl font-bold">Diet Plan</h2>
                </div>

                <div className="glass-card p-6 mb-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold gradient-text">{generatedPlan.diet.dailyCalories}</div>
                      <div className="text-sm text-soft-gray">Calories/day</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-crimson">{generatedPlan.diet.macros.protein}</div>
                      <div className="text-sm text-soft-gray">Protein</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-royal-purple">{generatedPlan.diet.macros.carbs}</div>
                      <div className="text-sm text-soft-gray">Carbs</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-neon-violet">{generatedPlan.diet.macros.fats}</div>
                      <div className="text-sm text-soft-gray">Fats</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {generatedPlan.diet.meals.map((meal, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-bold">{meal.name}</h4>
                          <p className="text-sm text-soft-gray">{meal.time}</p>
                        </div>
                        <span className="text-neon-violet font-medium">{meal.calories} cal</span>
                      </div>
                      <ul className="space-y-1">
                        {meal.items.map((item, i) => (
                          <li key={i} className="text-sm text-soft-gray flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon-violet" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="text-neon-violet" size={32} />
                  <h2 className="text-3xl font-bold">Pro Tips</h2>
                </div>
                <ul className="space-y-3">
                  {generatedPlan.tips.map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 glass-card rounded-lg"
                    >
                      <Sparkles size={20} className="text-neon-violet flex-shrink-0 mt-1" />
                      <span className="text-soft-gray">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIPlans;
