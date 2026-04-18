import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Shield, Target, Eye, Users, Award, Globe } from 'lucide-react';

export default function About() {
  const { darkMode } = useTheme();

  const values = [
    { icon: Target, title: 'Accountability', desc: 'Every complaint is tracked and assigned to the right department for swift action.' },
    { icon: Eye, title: 'Transparency', desc: 'Full visibility into complaint status with real-time updates and tracking.' },
    { icon: Users, title: 'Accessibility', desc: 'Simple, user-friendly interface accessible to everyone, on any device.' },
    { icon: Award, title: 'Excellence', desc: 'We strive for the highest standards in complaint resolution and user satisfaction.' },
  ];

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4">
            <Globe className="w-4 h-4" />
            About Us
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Making Complaints <span className="gradient-text">Matter</span>
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            We built the Complaint Portal to bridge the gap between citizens and authorities.
            Our platform ensures that every complaint is heard, tracked, and resolved efficiently.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-8 sm:p-12 rounded-3xl mb-16 ${darkMode ? 'glass' : 'glass-light shadow-xl'}`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our <span className="gradient-text">Mission</span></h2>
              <p className={`leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                To provide a transparent, efficient, and accessible platform for citizens to voice their
                concerns and for authorities to address them promptly. We believe that every voice matters
                and every complaint deserves attention.
              </p>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Our platform leverages modern technology to streamline the entire complaint lifecycle —
                from registration to resolution — ensuring accountability at every step.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-3xl gradient-primary flex items-center justify-center animate-glow">
                <Shield className="w-24 h-24 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our <span className="gradient-text">Core Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl text-center hover:-translate-y-1 transition-all ${
                  darkMode ? 'glass hover:bg-white/10' : 'glass-light shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center p-8 rounded-2xl ${darkMode ? 'bg-dark-800' : 'bg-gray-50'}`}
        >
          <h3 className="text-xl font-semibold mb-2">Built with ❤️</h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            This portal is built using the MERN Stack (MongoDB, Express.js, React.js, Node.js)
            with a focus on modern design, security, and user experience.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
