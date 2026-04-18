import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  Shield,
  FileText,
  Search,
  BarChart3,
  Clock,
  CheckCircle2,
  ArrowRight,
  Users,
  Zap,
  Lock,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function Home() {
  const { darkMode } = useTheme();
  const { user } = useAuth();

  const features = [
    { icon: FileText, title: 'Easy Registration', desc: 'Submit complaints in minutes with our intuitive form and upload supporting documents.' },
    { icon: Search, title: 'Real-time Tracking', desc: 'Track your complaint status in real-time with unique Complaint IDs and email notifications.' },
    { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Comprehensive analytics with charts to monitor complaint trends and resolution rates.' },
    { icon: Clock, title: 'Fast Resolution', desc: 'Automated department routing ensures your complaint reaches the right team quickly.' },
    { icon: Lock, title: 'Secure & Private', desc: 'Your data is protected with industry-standard encryption and secure authentication.' },
    { icon: Zap, title: 'Instant Notifications', desc: 'Get email updates whenever your complaint status changes. Stay informed always.' },
  ];

  const stats = [
    { value: '10K+', label: 'Complaints Resolved' },
    { value: '95%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support Available' },
    { value: '50+', label: 'Departments' },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4" />
              Trusted by thousands of users
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6"
            >
              Register &{' '}
              <span className="gradient-text">Track</span>
              <br />
              Complaints Effortlessly
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-lg sm:text-xl mb-8 max-w-2xl mx-auto ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              A modern, secure platform for filing complaints and tracking their resolution.
              Get real-time updates and ensure your voice is heard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to={user ? '/complaints/new' : '/register'}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold btn-gradient text-lg"
              >
                {user ? 'Submit Complaint' : 'Get Started'}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/track"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                  darkMode
                    ? 'bg-white/10 text-white hover:bg-white/15'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                <Search className="w-5 h-5" />
                Track Complaint
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`text-center p-6 rounded-2xl ${
                  darkMode ? 'glass' : 'glass-light shadow-lg'
                }`}
              >
                <div className="text-3xl sm:text-4xl font-extrabold gradient-text">{stat.value}</div>
                <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className={`py-20 px-4 ${darkMode ? 'bg-dark-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Manage Complaints</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Our platform provides a comprehensive suite of tools for complaint management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`p-6 rounded-2xl transition-all hover:-translate-y-1 ${
                  darkMode
                    ? 'glass hover:bg-white/10'
                    : 'glass-light shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Register & Login', desc: 'Create your account in seconds and log in securely.', icon: Users },
              { step: '02', title: 'Submit Complaint', desc: 'Fill in the details, select category, upload evidence, and submit.', icon: FileText },
              { step: '03', title: 'Track Resolution', desc: 'Get real-time updates via email and track progress on your dashboard.', icon: CheckCircle2 },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mx-auto w-20 h-20 mb-6">
                  <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center animate-glow">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent-500 text-white text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-12 rounded-3xl gradient-primary relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of users who trust our platform for efficient complaint resolution.
            </p>
            <Link
              to={user ? '/complaints/new' : '/register'}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-600 font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
            >
              {user ? 'Submit a Complaint' : 'Create Free Account'}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
