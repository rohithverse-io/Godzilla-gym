import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Download, 
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  DollarSign
} from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';
import toast from 'react-hot-toast';

const Billing = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 29,
      features: [
        'AI Workout Plans',
        'Basic Analytics',
        'Community Access',
        'Mobile App Access'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 59,
      features: [
        'Everything in Basic',
        'Personal Trainer',
        'Advanced Analytics',
        'Diet Plans',
        'Priority Support'
      ],
      popular: true
    },
    {
      id: 'elite',
      name: 'Elite',
      price: 99,
      features: [
        'Everything in Pro',
        '24/7 Trainer Access',
        'Custom Meal Prep',
        'Recovery Tracking',
        'VIP Events Access'
      ]
    }
  ];

  const invoices = [
    {
      id: 'INV-2024-001',
      date: '2024-03-01',
      amount: 59,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'March 2024'
    },
    {
      id: 'INV-2024-002',
      date: '2024-02-01',
      amount: 59,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'February 2024'
    },
    {
      id: 'INV-2024-003',
      date: '2024-01-01',
      amount: 59,
      status: 'paid',
      plan: 'Pro Plan',
      period: 'January 2024'
    },
    {
      id: 'INV-2023-012',
      date: '2023-12-01',
      amount: 29,
      status: 'paid',
      plan: 'Basic Plan',
      period: 'December 2023'
    }
  ];

  const currentSubscription = {
    plan: 'Pro',
    status: 'active',
    nextBilling: '2024-04-01',
    amount: 59,
    paymentMethod: '•••• 4242'
  };

  const handleUpgrade = (planId) => {
    setSelectedPlan(planId);
    toast.success(`Upgrading to ${plans.find(p => p.id === planId).name} plan...`);
  };

  const handleDownloadInvoice = (invoice) => {
    toast.success(`Downloading invoice ${invoice.id}...`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid': return <CheckCircle size={16} className="text-green-400" />;
      case 'pending': return <Clock size={16} className="text-yellow-400" />;
      case 'failed': return <AlertCircle size={16} className="text-red-400" />;
      default: return null;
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
          className="mb-8"
        >
          <h1 className="text-4xl font-montserrat font-bold mb-2">
            Billing & <span className="gradient-text">Subscriptions</span>
          </h1>
          <p className="text-soft-gray">Manage your subscription and payment history</p>
        </motion.div>

        {/* Current Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-8 neon-glow-violet"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Current Subscription</h2>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold gradient-text">{currentSubscription.plan}</span>
                <span className="px-3 py-1 bg-green-400/20 text-green-400 rounded-full text-sm font-medium">
                  {currentSubscription.status}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-soft-gray mb-1">Next billing</p>
              <p className="text-xl font-bold">{currentSubscription.nextBilling}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign size={20} className="text-neon-violet" />
                <p className="text-sm text-soft-gray">Amount</p>
              </div>
              <p className="text-2xl font-bold">${currentSubscription.amount}/mo</p>
            </div>
            <div className="glass-card p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard size={20} className="text-neon-violet" />
                <p className="text-sm text-soft-gray">Payment Method</p>
              </div>
              <p className="text-2xl font-bold">{currentSubscription.paymentMethod}</p>
            </div>
            <div className="glass-card p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <Calendar size={20} className="text-neon-violet" />
                <p className="text-sm text-soft-gray">Renewal</p>
              </div>
              <p className="text-lg font-bold">Auto-renew ON</p>
            </div>
          </div>
        </motion.div>

        {/* Available Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Available Plans</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`glass-card-hover p-6 relative ${
                  plan.popular ? 'neon-glow-violet' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-crimson via-royal-purple to-neon-violet px-4 py-1 rounded-full text-sm font-bold">
                      CURRENT PLAN
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-end justify-center gap-1 mb-4">
                    <span className="text-5xl font-bold gradient-text">${plan.price}</span>
                    <span className="text-soft-gray mb-2">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-neon-violet flex-shrink-0" />
                      <span className="text-soft-gray text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={plan.id === 'pro'}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.id === 'pro'
                      ? 'glass-card cursor-not-allowed opacity-50'
                      : plan.popular
                      ? 'btn-primary'
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  {plan.id === 'pro' ? 'Current Plan' : plan.id === 'elite' ? 'Upgrade' : 'Downgrade'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-crimson to-royal-purple flex items-center justify-center">
                <CreditCard size={32} />
              </div>
              <div>
                <p className="font-bold text-lg">Visa ending in 4242</p>
                <p className="text-sm text-soft-gray">Expires 12/2025</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              Update
            </motion.button>
          </div>
        </motion.div>

        {/* Invoice History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-6">Invoice History</h2>
          <div className="space-y-3">
            {invoices.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05 }}
                className="glass-card p-4 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-violet to-royal-purple flex items-center justify-center">
                      {getStatusIcon(invoice.status)}
                    </div>
                    <div>
                      <p className="font-bold">{invoice.id}</p>
                      <p className="text-sm text-soft-gray">{invoice.plan} - {invoice.period}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-bold text-lg">${invoice.amount}</p>
                      <p className="text-sm text-soft-gray">{invoice.date}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDownloadInvoice(invoice)}
                      className="p-2 glass-card rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Download size={20} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Billing;
