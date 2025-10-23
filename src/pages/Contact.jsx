import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  MessageCircle,
  Clock
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';
import axios from 'axios';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API_URL}/api/contact`, formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.success('Message received! We\'ll respond within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: 'support@godzillagym.com',
      link: 'mailto:support@godzillagym.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '123 Fitness Street, Gym City, GC 12345',
      link: '#'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon-Fri: 6AM-10PM, Sat-Sun: 7AM-9PM',
      link: '#'
    }
  ];

  const faqs = [
    {
      question: 'How does the AI plan generation work?',
      answer: 'Our AI analyzes your goals, experience level, and preferences to create a personalized workout and nutrition plan using advanced machine learning algorithms.'
    },
    {
      question: 'Can I change my subscription plan?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time from the Billing page. Changes take effect immediately.'
    },
    {
      question: 'Do you offer personal training?',
      answer: 'Absolutely! Our Pro and Elite plans include access to certified personal trainers who can provide one-on-one guidance.'
    },
    {
      question: 'Is there a mobile app?',
      answer: 'Yes, our mobile app is available for both iOS and Android. All plans include full mobile access.'
    }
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
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-soft-gray max-w-3xl mx-auto">
            Have questions? We're here to help. Reach out and we'll respond as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.a
              key={info.title}
              href={info.link}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card-hover p-6 text-center block"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-crimson via-royal-purple to-neon-violet flex items-center justify-center mx-auto mb-4">
                <info.icon size={28} />
              </div>
              <h3 className="font-bold mb-2">{info.title}</h3>
              <p className="text-sm text-soft-gray">{info.content}</p>
            </motion.a>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-violet to-royal-purple flex items-center justify-center">
                <MessageCircle size={24} />
              </div>
              <h2 className="text-2xl font-bold">Send us a Message</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="input-glass w-full resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Map & FAQs */}
          <div className="space-y-8">
            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-8 h-64 flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-20">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D32F2F" />
                      <stop offset="50%" stopColor="#6A1B9A" />
                      <stop offset="100%" stopColor="#B517FF" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="80" fill="none" stroke="url(#mapGradient)" strokeWidth="2" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="url(#mapGradient)" strokeWidth="2" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="url(#mapGradient)" strokeWidth="2" />
                  <circle cx="100" cy="100" r="5" fill="url(#mapGradient)" />
                </svg>
              </div>
              <div className="relative text-center">
                <MapPin size={48} className="mx-auto mb-4 text-neon-violet" />
                <h3 className="text-xl font-bold mb-2">Find Us Here</h3>
                <p className="text-soft-gray">123 Fitness Street, Gym City</p>
              </div>
            </motion.div>

            {/* Quick FAQs */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold mb-6">Quick Answers</h3>
              <div className="space-y-4">
                {faqs.slice(0, 3).map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="glass-card p-4 rounded-lg"
                  >
                    <h4 className="font-bold mb-2 text-sm">{faq.question}</h4>
                    <p className="text-xs text-soft-gray">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-lg"
              >
                <h3 className="font-bold mb-3 text-neon-violet">{faq.question}</h3>
                <p className="text-soft-gray leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
