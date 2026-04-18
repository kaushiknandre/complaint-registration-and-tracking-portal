import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle2, AlertCircle, XCircle, Loader, Search, Filter } from 'lucide-react';
import { getMyComplaints } from '../services/api';

const statusConfig = {
  Pending: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
  'Under Review': { color: 'text-blue-400', bg: 'bg-blue-400/10', icon: AlertCircle },
  'In Progress': { color: 'text-orange-400', bg: 'bg-orange-400/10', icon: Loader },
  Resolved: { color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
  Rejected: { color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

const priorityColors = {
  High: 'text-red-400 bg-red-400/10',
  Medium: 'text-yellow-400 bg-yellow-400/10',
  Low: 'text-green-400 bg-green-400/10',
};

export default function MyComplaints() {
  const { darkMode } = useTheme();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (filter) params.status = filter;
      const res = await getMyComplaints(params);
      setComplaints(res.data.complaints);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, [filter, page]);

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">My <span className="gradient-text">Complaints</span></h1>
            <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{pagination.total} total complaints</p>
          </div>
          <div className="flex gap-2">
            <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}
              className={`px-4 py-2 rounded-xl outline-none border text-sm ${
                darkMode ? 'bg-dark-700 border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'
              }`}>
              <option value="">All Status</option>
              {Object.keys(statusConfig).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </motion.div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton h-24 w-full rounded-2xl" />)}
          </div>
        ) : complaints.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className={`text-center py-16 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
            <FileText className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
            <h3 className="text-xl font-semibold mb-2">No Complaints Found</h3>
            <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {filter ? `No complaints with status "${filter}"` : "You haven't submitted any complaints yet"}
            </p>
            <Link to="/complaints/new" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold btn-gradient">
              Submit a Complaint
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="space-y-4">
              {complaints.map((c, i) => {
                const sc = statusConfig[c.status];
                return (
                  <motion.div
                    key={c._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/complaints/${c._id}`}
                      className={`block p-5 rounded-2xl transition-all hover:-translate-y-0.5 ${
                        darkMode ? 'glass hover:bg-white/10' : 'bg-white shadow-md hover:shadow-xl'
                      }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.complaintId}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[c.priority]}`}>{c.priority}</span>
                          </div>
                          <h3 className="font-semibold truncate">{c.title}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.category}</span>
                            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                              {new Date(c.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${sc?.bg} ${sc?.color}`}>
                          {c.status}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: pagination.pages }, (_, i) => (
                  <button key={i + 1} onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                      page === i + 1
                        ? 'bg-primary-500 text-white'
                        : darkMode ? 'bg-dark-700 text-gray-400 hover:bg-dark-600' : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}>
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
