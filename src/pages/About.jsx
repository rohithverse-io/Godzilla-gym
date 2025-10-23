import { motion } from 'framer-motion';
import { 
  Target, 
  Heart, 
  Zap, 
  Users,
  Award,
  TrendingUp,
  Brain,
  Sparkles
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

const RotatingDumbbell = () => {
  return (
    <mesh rotation={[0, 0, 0]}>
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial color="#B517FF" wireframe />
      </Sphere>
    </mesh>
  );
};

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Empowering individuals to achieve their fitness goals through innovative AI technology'
    },
    {
      icon: Heart,
      title: 'Member-First',
      description: 'Every decision we make prioritizes the health and success of our community'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge AI and fitness science'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a supportive ecosystem where everyone can thrive together'
    }
  ];

  const team = [
    {
      name: 'Alex Thompson',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Former athlete and tech entrepreneur passionate about fitness innovation'
    },
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief AI Officer',
      image: '👩‍🔬',
      bio: 'PhD in Machine Learning, specialized in health and fitness applications'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Head of Training',
      image: '👨‍🏫',
      bio: '15+ years experience, certified in multiple training methodologies'
    },
    {
      name: 'Emma Williams',
      role: 'Nutrition Director',
      image: '👩‍⚕️',
      bio: 'Registered Dietitian with expertise in sports nutrition'
    }
  ];

  const stats = [
    { value: '10K+', label: 'Active Members' },
    { value: '150+', label: 'Expert Trainers' },
    { value: '50K+', label: 'AI Plans Generated' },
    { value: '98%', label: 'Success Rate' }
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <ThreeBackground />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-6">
            About <span className="gradient-text">Godzilla Gym</span>
          </h1>
          <p className="text-xl text-soft-gray max-w-3xl mx-auto">
            Revolutionizing fitness through the power of artificial intelligence and human expertise
          </p>
        </motion.div>

        {/* 3D Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 mb-16 h-96 rounded-2xl overflow-hidden"
        >
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <RotatingDumbbell />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
          </Canvas>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-crimson to-royal-purple flex items-center justify-center mb-6">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-soft-gray leading-relaxed">
              To democratize access to world-class fitness guidance by combining artificial 
              intelligence with certified trainer expertise. We believe everyone deserves a 
              personalized path to their fitness goals, regardless of their starting point or budget.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-royal-purple to-neon-violet flex items-center justify-center mb-6">
              <Sparkles size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-soft-gray leading-relaxed">
              To become the global leader in AI-powered fitness solutions, creating a future 
              where technology and human expertise work seamlessly together to help millions 
              achieve their health and wellness goals.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card p-6 text-center"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-soft-gray">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-montserrat font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-violet to-royal-purple flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-soft-gray text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-12 mb-16 neon-glow-violet"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-crimson via-royal-purple to-neon-violet flex items-center justify-center">
              <Brain size={32} />
            </div>
            <h2 className="text-3xl font-bold">Our AI Philosophy</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3 text-neon-violet">Powered by Gemini AI</h3>
              <p className="text-soft-gray leading-relaxed mb-4">
                We leverage Google's advanced Gemini AI to analyze your fitness data, understand 
                your goals, and generate personalized workout and nutrition plans. Our AI learns 
                from millions of successful fitness journeys to optimize your path to success.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3 text-neon-violet">Human + AI Collaboration</h3>
              <p className="text-soft-gray leading-relaxed mb-4">
                While AI provides the intelligence and scalability, our certified trainers review 
                and refine every plan. This hybrid approach ensures you get the best of both worlds: 
                cutting-edge technology with human expertise and empathy.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-montserrat font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-neon-violet font-medium mb-3">{member.role}</p>
                <p className="text-sm text-soft-gray">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-12 text-center"
        >
          <Award size={64} className="mx-auto mb-6 text-neon-violet" />
          <h2 className="text-4xl font-montserrat font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-xl text-soft-gray mb-8 max-w-2xl mx-auto">
            Be part of a revolution in fitness. Start your transformation journey today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-12 py-4 text-lg"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
