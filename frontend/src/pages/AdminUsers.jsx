import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Users, Trash2, Search, Loader, Shield, User } from 'lucide-react';
import { getAdminUsers, deleteUser } from '../services/api';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const { darkMode } = useTheme();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getAdminUsers({ page, limit: 10 });
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? All their complaints will remain.')) return;
    try {
      await deleteUser(id);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Manage <span className="gradient-text">Users</span></h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{pagination.total} registered users</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className={`rounded-2xl overflow-hidden ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className={`text-sm ${darkMode ? 'bg-white/5 text-gray-400' : 'bg-gray-50 text-gray-500'} border-b border-gray-200/10`}>
                  <th className="p-4 font-medium">User Info</th>
                  <th className="p-4 font-medium">Role</th>
                  <th className="p-4 font-medium">Registered Date</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/10">
                {loading ? (
                  <tr><td colSpan="4" className="p-8 text-center"><Loader className="w-6 h-6 animate-spin mx-auto text-primary-500" /></td></tr>
                ) : users.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-500">No users found.</td></tr>
                ) : (
                  users.map(u => (
                    <tr key={u._id} className={`hover:${darkMode ? 'bg-white/5' : 'bg-gray-50'} transition-colors`}>
                      <td className="p-4 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                          u.role === 'admin' ? 'bg-primary-500' : darkMode ? 'bg-dark-600' : 'bg-gray-300'
                        }`}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{u.name}</p>
                          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{u.email}</p>
                          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{u.phone}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                          u.role === 'admin' ? 'bg-primary-500/10 text-primary-500' : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {u.role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-sm">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right">
                        {u.role !== 'admin' && (
                          <button onClick={() => handleDelete(u._id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors" title="Delete User">
                            <Trash2 className="w-4 h-4" />
                          </button>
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
