import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Shield, Globe, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { darkMode } = useTheme();

  return (
    <footer
      className={`${
        darkMode
          ? 'bg-dark-900 border-white/10 text-gray-400'
          : 'bg-gray-50 border-gray-200 text-gray-500'
      } border-t`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Complaint<span className="gradient-text">Portal</span>
              </span>
            </div>
            <p className="text-sm max-w-md leading-relaxed">
              A modern platform for registering and tracking complaints efficiently.
              Your voice matters — we ensure every complaint gets the attention it deserves.
            </p>
            <div className="flex gap-3 mt-4">
              {[Globe, Phone, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className={`p-2 rounded-lg transition-all ${
                    darkMode ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-gray-200 text-gray-400 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {['/', '/about', '/contact', '/faq', '/track'].map((path) => (
                <li key={path}>
                  <Link
                    to={path}
                    className={`hover:${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}
                  >
                    {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={`font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/track" className="hover:text-primary-400 transition-colors">Track Complaint</Link></li>
              <li><Link to="/register" className="hover:text-primary-400 transition-colors">Create Account</Link></li>
            </ul>
          </div>
        </div>

        <div className={`border-t ${darkMode ? 'border-white/10' : 'border-gray-200'} mt-8 pt-8 text-center text-sm`}>
          <p>&copy; {new Date().getFullYear()} ComplaintPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
