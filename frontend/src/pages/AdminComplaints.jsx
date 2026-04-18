import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download, Edit, Trash2, X, Check, Eye, Loader } from 'lucide-react';
import { getAdminComplaints, updateComplaintStatus, deleteComplaint, exportComplaints } from '../services/api';
import toast from 'react-hot-toast';

export default function AdminComplaints() {
  const { darkMode } = useTheme();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ status: '', note: '', department: '' });

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const res = await getAdminComplaints(params);
      setComplaints(res.data.complaints);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce search
    const timer = setTimeout(() => {
      setPage(1);
      fetchComplaints();
    }, 500);
    return () => clearTimeout(timer);
  }, [search, statusFilter, page]);

  const handleUpdateStatus = async (id) => {
    try {
      await updateComplaintStatus(id, editForm);
      toast.success('Complaint updated successfully');
      setEditingId(null);
      fetchComplaints();
    } catch (err) {
      toast.error('Failed to update complaint');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint? This cannot be undone.')) return;
    try {
      await deleteComplaint(id);
      toast.success('Complaint deleted');
      fetchComplaints();
    } catch (err) {
      toast.error('Failed to delete complaint');
    }
  };

  const handleExport = async () => {
    try {
      const res = await exportComplaints();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `complaints_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      toast.error('Failed to export data');
    }
  };

  const inputClass = `px-3 py-2 rounded-lg outline-none border text-sm transition-all ${
    darkMode ? 'bg-dark-700 border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'
  }`;

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Manage <span className="gradient-text">Complaints</span></h1>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{pagination.total} total complaints found</p>
          </div>
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 text-green-500 font-medium hover:bg-green-500/20 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className={`p-4 rounded-2xl mb-6 flex flex-col sm:flex-row gap-4 ${darkMode ? 'glass' : 'bg-white shadow-md'}`}>
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input type="text" placeholder="Search by ID, title, or description..." value={search} onChange={(e) => setSearch(e.target.value)} className={`w-full pl-9 ${inputClass}`} />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={inputClass}>
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </motion.div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className={`rounded-2xl overflow-hidden ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className={`text-sm ${darkMode ? 'bg-white/5 text-gray-400' : 'bg-gray-50 text-gray-500'} border-b border-gray-200/10`}>
                  <th className="p-4 font-medium">Complaint Info</th>
                  <th className="p-4 font-medium">User</th>
                  <th className="p-4 font-medium">Status & Dept</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/10">
                {loading ? (
                  <tr><td colSpan="4" className="p-8 text-center"><Loader className="w-6 h-6 animate-spin mx-auto text-primary-500" /></td></tr>
                ) : complaints.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-500">No complaints found.</td></tr>
                ) : (
                  complaints.map(c => (
                    <tr key={c._id} className={`hover:${darkMode ? 'bg-white/5' : 'bg-gray-50'} transition-colors`}>
                      <td className="p-4">
                        <p className="font-medium text-sm max-w-[250px] truncate" title={c.title}>{c.title}</p>
                        <div className="flex gap-2 mt-1">
                          <span className={`text-xs font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.complaintId}</span>
                          <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.category}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium">{c.userId?.name || 'Unknown'}</p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.userId?.email || 'N/A'}</p>
                      </td>
                      <td className="p-4">
                        {editingId === c._id ? (
                          <div className="flex flex-col gap-2">
                            <select value={editForm.status} onChange={(e) => setEditForm({...editForm, status: e.target.value})} className={inputClass}>
                              <option value="Pending">Pending</option>
                              <option value="Under Review">Under Review</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                            <input type="text" placeholder="Update Note (optional)" value={editForm.note} onChange={(e) => setEditForm({...editForm, note: e.target.value})} className={inputClass} />
                          </div>
                        ) : (
                          <div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium inline-block mb-1 ${
                              c.status === 'Resolved' ? 'bg-green-500/10 text-green-500' :
                              c.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' :
                              c.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                            }`}>{c.status}</span>
                            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.department}</p>
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-right space-x-2">
                        {editingId === c._id ? (
                          <>
                            <button onClick={() => handleUpdateStatus(c._id)} className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20" title="Save"><Check className="w-4 h-4" /></button>
                            <button onClick={() => setEditingId(null)} className="p-2 bg-gray-500/10 text-gray-500 rounded-lg hover:bg-gray-500/20" title="Cancel"><X className="w-4 h-4" /></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => { setEditingId(c._id); setEditForm({ status: c.status, department: c.department, note: '' }); }} className="p-2 bg-primary-500/10 text-primary-500 rounded-lg hover:bg-primary-500/20" title="Edit Status"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(c._id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20" title="Delete"><Trash2 className="w-4 h-4" /></button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className={`p-4 border-t flex justify-center gap-2 ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
              {Array.from({ length: pagination.pages }, (_, i) => (
                <button key={i + 1} onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                    page === i + 1 ? 'bg-primary-500 text-white' : darkMode ? 'bg-dark-700 text-gray-400 hover:bg-dark-600' : 'bg-white text-gray-600 hover:bg-gray-100 border'
                  }`}>
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
