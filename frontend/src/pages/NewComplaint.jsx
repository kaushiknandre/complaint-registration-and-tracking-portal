import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FileText, Upload, Send, MapPin, Phone, Tag, AlertTriangle, Building } from 'lucide-react';
import { createComplaint } from '../services/api';
import toast from 'react-hot-toast';

const categories = [
  'Infrastructure', 'Water Supply', 'Electricity', 'Roads', 'Sanitation',
  'Public Safety', 'Noise Complaint', 'Environmental', 'Government Services', 'Other',
];

const departments = [
  'General', 'Electricity Board', 'Water Department', 'Roads & Transport',
  'Sanitation', 'Public Safety', 'Environment', 'Municipal Corporation',
];

export default function NewComplaint() {
  const { darkMode } = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', category: '', description: '', priority: 'Medium',
    department: 'General', location: '', contactInfo: '',
  });
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.category || !form.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (file) formData.append('attachment', file);

      const res = await createComplaint(formData);
      toast.success(`Complaint submitted! ID: ${res.data.complaint.complaintId}`);
      navigate('/complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl outline-none border transition-all ${
    darkMode ? 'bg-dark-700 border-white/10 text-white placeholder-gray-500 focus:border-primary-500'
      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-primary-500'
  }`;

  const labelClass = `block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">
            Submit New <span className="gradient-text">Complaint</span>
          </h1>
          <p className={`mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Fill in the details below to register your complaint
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}
        >
          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className={labelClass}><FileText className="w-4 h-4 inline mr-1" />Complaint Title *</label>
              <input type="text" placeholder="Brief title describing your complaint"
                value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
            </div>

            {/* Category & Priority */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}><Tag className="w-4 h-4 inline mr-1" />Category *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputClass}>
                  <option value="">Select Category</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}><AlertTriangle className="w-4 h-4 inline mr-1" />Priority</label>
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className={inputClass}>
                  {['Low', 'Medium', 'High'].map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>

            {/* Department */}
            <div>
              <label className={labelClass}><Building className="w-4 h-4 inline mr-1" />Department</label>
              <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}>
                {departments.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>Description *</label>
              <textarea rows="5" placeholder="Provide detailed description of your complaint..."
                value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={`${inputClass} resize-none`} />
            </div>

            {/* Location & Contact */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}><MapPin className="w-4 h-4 inline mr-1" />Location</label>
                <input type="text" placeholder="Address or area" value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}><Phone className="w-4 h-4 inline mr-1" />Contact Info</label>
                <input type="text" placeholder="Phone number" value={form.contactInfo}
                  onChange={(e) => setForm({ ...form, contactInfo: e.target.value })} className={inputClass} />
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className={labelClass}><Upload className="w-4 h-4 inline mr-1" />Attachment (Optional)</label>
              <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                darkMode ? 'border-white/10 hover:border-primary-500/50' : 'border-gray-300 hover:border-primary-500'
              }`}>
                <input type="file" id="attachment" className="hidden"
                  accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx"
                  onChange={(e) => setFile(e.target.files[0])} />
                <label htmlFor="attachment" className="cursor-pointer">
                  <Upload className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {file ? file.name : 'Click to upload image or document (max 5MB)'}
                  </p>
                </label>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl text-white font-semibold btn-gradient flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <><Send className="w-5 h-5" /> Submit Complaint</>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
