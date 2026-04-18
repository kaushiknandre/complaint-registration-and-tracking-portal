import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FileText, PlusCircle, Clock, CheckCircle2, AlertCircle, XCircle, Loader, ArrowRight } from 'lucide-react';
import { getMyComplaints } from '../services/api';

const statusConfig = {
  Pending: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
  'Under Review': { color: 'text-blue-400', bg: 'bg-blue-400/10', icon: AlertCircle },
  'In Progress': { color: 'text-orange-400', bg: 'bg-orange-400/10', icon: Loader },
  Resolved: { color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
  Rejected: { color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

export default function Dashboard() {
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await getMyComplaints({ limit: 5 });
        setComplaints(res.data.complaints);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const stats = [
    { label: 'Total', value: complaints.length, icon: FileText, color: 'from-primary-500 to-secondary-500' },
    { label: 'Pending', value: complaints.filter((c) => c.status === 'Pending').length, icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { label: 'In Progress', value: complaints.filter((c) => ['Under Review', 'In Progress'].includes(c.status)).length, icon: Loader, color: 'from-blue-500 to-cyan-500' },
    { label: 'Resolved', value: complaints.filter((c) => c.status === 'Resolved').length, icon: CheckCircle2, color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome back, <span className="gradient-text">{user?.name}</span>
          </h1>
          <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Here's an overview of your complaints
          </p>
        </motion.div>

        {/* Quick action */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <Link
            to="/complaints/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold btn-gradient"
          >
            <PlusCircle className="w-5 h-5" />
            Submit New Complaint
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent complaints */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-200/10">
            <h2 className="text-lg font-semibold">Recent Complaints</h2>
            <Link to="/complaints" className="text-primary-400 hover:text-primary-500 text-sm flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="p-6 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-16 w-full" />
              ))}
            </div>
          ) : complaints.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No complaints yet</p>
              <Link to="/complaints/new" className="text-primary-400 hover:text-primary-500 text-sm mt-2 inline-block">
                Submit your first complaint
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200/10">
              {complaints.map((c) => {
                const sc = statusConfig[c.status];
                return (
                  <Link
                    key={c._id}
                    to={`/complaints/${c._id}`}
                    className={`flex items-center justify-between p-4 hover:${darkMode ? 'bg-white/5' : 'bg-gray-50'} transition-colors`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{c.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.complaintId}</span>
                        <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.category}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${sc?.bg} ${sc?.color}`}>
                      {c.status}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
