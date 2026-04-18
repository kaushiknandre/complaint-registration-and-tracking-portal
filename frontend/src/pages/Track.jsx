import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Search, Clock, CheckCircle2, AlertCircle, Loader, XCircle } from 'lucide-react';
import { trackComplaint } from '../services/api';
import toast from 'react-hot-toast';

const statusConfig = {
  Pending: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
  'Under Review': { color: 'text-blue-400', bg: 'bg-blue-400/10', icon: AlertCircle },
  'In Progress': { color: 'text-orange-400', bg: 'bg-orange-400/10', icon: Loader },
  Resolved: { color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
  Rejected: { color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

export default function Track() {
  const { darkMode } = useTheme();
  const [searchId, setSearchId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) {
      toast.error('Please enter a Complaint ID');
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const res = await trackComplaint(searchId.trim());
      setComplaint(res.data.complaint);
    } catch {
      setComplaint(null);
      toast.error('Complaint not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const sc = complaint ? statusConfig[complaint.status] : null;

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Track Your <span className="gradient-text">Complaint</span>
          </h1>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Enter your Complaint ID to check the current status.
          </p>
        </motion.div>

        {/* Search */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSearch}
          className="flex gap-3 mb-8"
        >
          <div className="relative flex-1">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter Complaint ID (e.g., CMP-2026-00001)"
              className={`w-full pl-12 pr-4 py-4 rounded-xl outline-none border text-lg ${
                darkMode
                  ? 'bg-dark-700 border-white/10 text-white placeholder-gray-500 focus:border-primary-500'
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-primary-500'
              }`}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-4 rounded-xl text-white font-semibold btn-gradient disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Track'}
          </button>
        </motion.form>

        {/* Result */}
        {loading && (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        )}

        {!loading && searched && !complaint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-12 rounded-2xl ${darkMode ? 'glass' : 'glass-light shadow-lg'}`}
          >
            <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Complaint Not Found</h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Please check the Complaint ID and try again.
            </p>
          </motion.div>
        )}

        {!loading && complaint && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl overflow-hidden ${darkMode ? 'glass' : 'glass-light shadow-xl'}`}
          >
            {/* Status banner */}
            <div className={`p-6 ${sc?.bg}`}>
              <div className="flex items-center gap-3">
                {sc && <sc.icon className={`w-8 h-8 ${sc.color}`} />}
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Current Status</p>
                  <p className={`text-2xl font-bold ${sc?.color}`}>{complaint.status}</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 space-y-4">
              {[
                ['Complaint ID', complaint.complaintId],
                ['Title', complaint.title],
                ['Category', complaint.category],
                ['Priority', complaint.priority],
                ['Department', complaint.department],
                ['Filed On', new Date(complaint.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })],
                ['Last Updated', new Date(complaint.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-gray-200/10">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}

              {/* Timeline */}
              {complaint.statusHistory && complaint.statusHistory.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-4">Status Timeline</h3>
                  <div className="space-y-4 ml-4 border-l-2 border-primary-500/30">
                    {complaint.statusHistory.map((entry, i) => {
                      const entryConfig = statusConfig[entry.status];
                      return (
                        <div key={i} className="relative pl-6">
                          <div className={`absolute -left-2 w-4 h-4 rounded-full ${
                            i === complaint.statusHistory.length - 1 ? 'bg-primary-500' : darkMode ? 'bg-dark-600' : 'bg-gray-300'
                          }`} />
                          <p className={`font-medium ${entryConfig?.color || ''}`}>{entry.status}</p>
                          {entry.note && (
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{entry.note}</p>
                          )}
                          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            {new Date(entry.changedAt).toLocaleString()}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
