import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Lock, Save, Shield } from 'lucide-react';
import { updateProfile, changePassword } from '../services/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { darkMode } = useTheme();
  const { user, updateUser } = useAuth();

  const [profileForm, setProfileForm] = useState({ name: '', phone: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', phone: user.phone || '' });
    }
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoadingProfile(true);
    try {
      const res = await updateProfile(profileForm);
      updateUser({ ...user, ...res.data.user });
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    setLoadingPassword(true);
    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoadingPassword(false);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl outline-none border transition-all ${
    darkMode ? 'bg-dark-700 border-white/10 text-white focus:border-primary-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-primary-500'
  }`;
  const labelClass = `block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Profile <span className="gradient-text">Settings</span></h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Manage your account details and security</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* User Info Card */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className={`col-span-1 p-6 rounded-2xl h-fit ${darkMode ? 'glass' : 'bg-white shadow-lg'}`}>
            <div className="text-center">
              <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-white shadow-lg">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user?.email}</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-500">
                <Shield className="w-3 h-3" /> {user?.role === 'admin' ? 'Administrator' : 'User'}
              </div>
            </div>
            <div className={`mt-6 pt-6 border-t ${darkMode ? 'border-white/10' : 'border-gray-200'} space-y-3`}>
              <div className="flex items-center gap-3">
                <Mail className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{user?.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{user?.phone || 'No phone added'}</span>
              </div>
            </div>
          </motion.div>

          {/* Forms */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            {/* Update Profile */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary-500" /> Personal Information
              </h3>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Email (Cannot be changed)</label>
                  <input type="email" value={user?.email || ''} disabled className={`${inputClass} opacity-50 cursor-not-allowed`} />
                </div>
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input type="text" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className={inputClass} />
                </div>
                <div className="pt-2">
                  <button type="submit" disabled={loadingProfile} className="px-6 py-2.5 rounded-xl text-white font-medium btn-gradient flex items-center gap-2 disabled:opacity-50">
                    {loadingProfile ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Update Profile
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Change Password */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary-500" /> Change Password
              </h3>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <label className={labelClass}>Current Password</label>
                  <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>New Password</label>
                  <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className={inputClass} required minLength={6} />
                </div>
                <div>
                  <label className={labelClass}>Confirm New Password</label>
                  <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} className={inputClass} required minLength={6} />
                </div>
                <div className="pt-2">
                  <button type="submit" disabled={loadingPassword} className="px-6 py-2.5 rounded-xl text-white font-medium btn-gradient flex items-center gap-2 disabled:opacity-50">
                    {loadingPassword ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Change Password
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
