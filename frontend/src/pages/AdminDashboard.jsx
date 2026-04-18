import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FileText, Users, Clock, CheckCircle2, AlertCircle, XCircle, Loader, BarChart3, PieChart, Activity } from 'lucide-react';
import { getAdminStats } from '../services/api';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function AdminDashboard() {
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getAdminStats();
        setStats(res.data.stats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="skeleton h-8 w-64 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-32 rounded-2xl" />)}
          </div>
          <div className="grid lg:grid-cols-2 gap-6 mt-8">
            <div className="skeleton h-80 rounded-2xl" />
            <div className="skeleton h-80 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Complaints', value: stats.totalComplaints, icon: FileText, color: 'from-primary-500 to-primary-600' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'from-green-400 to-green-600' },
    { label: 'Pending/Review', value: stats.pending + stats.underReview, icon: Clock, color: 'from-yellow-400 to-orange-500' },
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'from-blue-400 to-cyan-500' },
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: darkMode ? '#9ca3af' : '#4b5563' } }
    },
    scales: {
      y: { ticks: { color: darkMode ? '#9ca3af' : '#4b5563' }, grid: { color: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' } },
      x: { ticks: { color: darkMode ? '#9ca3af' : '#4b5563' }, grid: { display: false } }
    }
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Complaints Registered',
      data: stats.monthlyData.map(d => d.count),
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  const doughnutData = {
    labels: stats.categoryStats.map(c => c._id),
    datasets: [{
      data: stats.categoryStats.map(c => c.count),
      backgroundColor: [
        '#6366f1', '#a855f7', '#06b6d4', '#ec4899', '#f59e0b',
        '#10b981', '#3b82f6', '#ef4444', '#8b5cf6', '#14b8a6'
      ],
      borderWidth: 0
    }]
  };

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold mb-1">Admin <span className="gradient-text">Dashboard</span></h1>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Platform overview and statistics</p>
          </div>
          <Link to="/admin/complaints" className="px-4 py-2 rounded-xl bg-primary-500/10 text-primary-500 font-medium hover:bg-primary-500/20 transition-colors">
            Manage Complaints
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className={`p-6 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><Activity className="w-5 h-5 text-primary-500" /> Complaints Trend (This Year)</h3>
            <div className="h-72"><Line data={lineData} options={chartOptions} /></div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className={`p-6 rounded-2xl flex flex-col ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><PieChart className="w-5 h-5 text-primary-500" /> Category Distribution</h3>
            <div className="h-72 flex-1 flex justify-center"><Doughnut data={doughnutData} options={{...chartOptions, plugins: { legend: { position: 'right', labels: { color: darkMode ? '#9ca3af' : '#4b5563' } } }, scales: {x: {display:false}, y: {display:false}} }} /></div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className={`rounded-2xl overflow-hidden ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
          <div className="p-6 border-b border-gray-200/10 flex justify-between items-center">
            <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5 text-primary-500" /> Recent Complaints</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`text-sm ${darkMode ? 'bg-white/5 text-gray-400' : 'bg-gray-50 text-gray-500'} border-b border-gray-200/10`}>
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Title</th>
                  <th className="p-4 font-medium">User</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentComplaints.map(c => (
                  <tr key={c._id} className={`border-b border-gray-200/10 hover:${darkMode ? 'bg-white/5' : 'bg-gray-50'} transition-colors`}>
                    <td className="p-4 font-mono text-sm">{c.complaintId}</td>
                    <td className="p-4 font-medium max-w-[200px] truncate">{c.title}</td>
                    <td className="p-4 text-sm">{c.userId?.name || 'Unknown'}</td>
                    <td className="p-4 text-sm">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        c.status === 'Resolved' ? 'bg-green-500/10 text-green-500' :
                        c.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' :
                        c.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                      }`}>{c.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
