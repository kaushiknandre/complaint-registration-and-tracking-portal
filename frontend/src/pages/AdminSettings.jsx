import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Settings, Bell, Shield, Mail, Database, Save, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettings() {
  const { darkMode } = useTheme();
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    newComplaintAlerts: true,
    maintenanceMode: false,
    systemEmail: 'noreply@complaintportal.com',
    dataRetentionDays: '365'
  });

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success('Settings updated successfully');
    }, 800);
  };

  const inputClass = `w-full px-4 py-3 rounded-xl outline-none border transition-all ${
    darkMode ? 'bg-dark-700 border-white/10 text-white focus:border-primary-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-primary-500'
  }`;
  
  const labelClass = `block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`;

  const Toggle = ({ label, checked, onChange, description }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium">{label}</p>
        {description && <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? 'bg-primary-500' : darkMode ? 'bg-dark-600' : 'bg-gray-300'
        }`}
      >
        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`} />
      </button>
    </div>
  );

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-1">System <span className="gradient-text">Settings</span></h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Manage platform configuration and preferences</p>
        </motion.div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* General Settings */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b pb-3 border-gray-200/10">
                <Settings className="w-5 h-5 text-primary-500" /> General Configuration
              </h3>
              
              <div className="space-y-4">
                <Toggle 
                  label="Maintenance Mode" 
                  description="Disable user access temporarily"
                  checked={settings.maintenanceMode} 
                  onChange={(v) => setSettings({...settings, maintenanceMode: v})} 
                />
                
                <div className="pt-2">
                  <label className={labelClass}>System Email Address</label>
                  <div className="relative">
                    <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <input type="email" value={settings.systemEmail} onChange={e => setSettings({...settings, systemEmail: e.target.value})} className={`pl-9 ${inputClass}`} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Notification Settings */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b pb-3 border-gray-200/10">
                <Bell className="w-5 h-5 text-primary-500" /> Notifications
              </h3>
              
              <div className="space-y-2">
                <Toggle 
                  label="Email Notifications" 
                  description="Enable system-wide emails"
                  checked={settings.emailNotifications} 
                  onChange={(v) => setSettings({...settings, emailNotifications: v})} 
                />
                <Toggle 
                  label="New Complaint Alerts" 
                  description="Notify admins on new submissions"
                  checked={settings.newComplaintAlerts} 
                  onChange={(v) => setSettings({...settings, newComplaintAlerts: v})} 
                />
              </div>
            </motion.div>

            {/* Data & Security */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className={`p-6 sm:p-8 rounded-2xl md:col-span-2 ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b pb-3 border-gray-200/10">
                <Shield className="w-5 h-5 text-primary-500" /> Data & Security
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Data Retention (Days)</label>
                  <div className="relative">
                    <Database className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <input type="number" value={settings.dataRetentionDays} onChange={e => setSettings({...settings, dataRetentionDays: e.target.value})} className={`pl-9 ${inputClass}`} />
                  </div>
                  <p className={`mt-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>How long to keep resolved complaints before archiving.</p>
                </div>
              </div>
            </motion.div>

          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" disabled={loading} className="px-8 py-3 rounded-xl text-white font-medium btn-gradient flex items-center gap-2 disabled:opacity-50">
              {loading ? <Loader className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} Save Changes
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
