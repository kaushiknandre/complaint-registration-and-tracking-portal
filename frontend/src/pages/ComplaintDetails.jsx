import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, CheckCircle2, AlertCircle, XCircle, Loader, Star, MapPin, Phone, Tag, Building, Paperclip } from 'lucide-react';
import { getComplaint, addFeedback } from '../services/api';
import toast from 'react-hot-toast';

const statusConfig = {
  Pending: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
  'Under Review': { color: 'text-blue-400', bg: 'bg-blue-400/10', icon: AlertCircle },
  'In Progress': { color: 'text-orange-400', bg: 'bg-orange-400/10', icon: Loader },
  Resolved: { color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
  Rejected: { color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

export default function ComplaintDetails() {
  const { id } = useParams();
  const { darkMode } = useTheme();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await getComplaint(id);
        setComplaint(res.data.complaint);
      } catch (err) {
        toast.error('Failed to load complaint details');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaint();
  }, [id]);

  const handleFeedback = async () => {
    if (!feedbackRating) { toast.error('Please select a rating'); return; }
    setSubmittingFeedback(true);
    try {
      const res = await addFeedback(id, { rating: feedbackRating, comment: feedbackComment });
      setComplaint(res.data.complaint);
      toast.success('Thank you for your feedback!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900' : 'bg-gray-50'}`}>
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <div className="skeleton h-8 w-48" />
          <div className="skeleton h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className={`min-h-screen pt-24 pb-12 flex items-center justify-center ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50'}`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Complaint Not Found</h2>
          <Link to="/complaints" className="text-primary-400">Go back to complaints</Link>
        </div>
      </div>
    );
  }

  const sc = statusConfig[complaint.status];

  return (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/complaints" className={`inline-flex items-center gap-1 text-sm mb-6 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}>
            <ArrowLeft className="w-4 h-4" /> Back to Complaints
          </Link>

          {/* Header */}
          <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <span className={`font-mono text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{complaint.complaintId}</span>
              <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${sc?.bg} ${sc?.color}`}>{complaint.status}</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">{complaint.title}</h1>
            <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{complaint.description}</p>
          </div>

          {/* Details grid */}
          <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
            <h2 className="font-semibold mb-4">Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Tag, label: 'Category', value: complaint.category },
                { icon: AlertCircle, label: 'Priority', value: complaint.priority },
                { icon: Building, label: 'Department', value: complaint.department },
                { icon: MapPin, label: 'Location', value: complaint.location || 'Not specified' },
                { icon: Phone, label: 'Contact', value: complaint.contactInfo || 'Not specified' },
                { icon: Clock, label: 'Filed On', value: new Date(complaint.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className={`w-5 h-5 mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <div>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Attachment */}
            {complaint.attachment && (
              <div className="mt-4 pt-4 border-t border-gray-200/10">
                <a href={complaint.attachment} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-500">
                  <Paperclip className="w-4 h-4" /> View Attachment
                </a>
              </div>
            )}
          </div>

          {/* Status Timeline */}
          {complaint.statusHistory && complaint.statusHistory.length > 0 && (
            <div className={`p-6 rounded-2xl mb-6 ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h2 className="font-semibold mb-4">Status Timeline</h2>
              <div className="space-y-4 ml-4 border-l-2 border-primary-500/30">
                {complaint.statusHistory.map((entry, i) => {
                  const entryConfig = statusConfig[entry.status];
                  return (
                    <div key={i} className="relative pl-6">
                      <div className={`absolute -left-2 w-4 h-4 rounded-full ${
                        i === complaint.statusHistory.length - 1 ? 'bg-primary-500' : darkMode ? 'bg-dark-600' : 'bg-gray-300'
                      }`} />
                      <p className={`font-medium ${entryConfig?.color || ''}`}>{entry.status}</p>
                      {entry.note && <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{entry.note}</p>}
                      <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {new Date(entry.changedAt).toLocaleString()}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Feedback */}
          {complaint.status === 'Resolved' && (
            <div className={`p-6 rounded-2xl ${darkMode ? 'glass' : 'bg-white shadow-xl'}`}>
              <h2 className="font-semibold mb-4">
                {complaint.feedback?.rating ? 'Your Feedback' : 'Give Feedback'}
              </h2>
              {complaint.feedback?.rating ? (
                <div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-6 h-6 ${s <= complaint.feedback.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`} />
                    ))}
                  </div>
                  {complaint.feedback.comment && (
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{complaint.feedback.comment}</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} onClick={() => setFeedbackRating(s)}>
                        <Star className={`w-8 h-8 transition-colors ${
                          s <= feedbackRating ? 'text-yellow-400 fill-yellow-400' : darkMode ? 'text-gray-600' : 'text-gray-300'
                        }`} />
                      </button>
                    ))}
                  </div>
                  <textarea rows="3" placeholder="Share your experience (optional)"
                    value={feedbackComment} onChange={(e) => setFeedbackComment(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl outline-none border resize-none ${
                      darkMode ? 'bg-dark-700 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200'
                    }`} />
                  <button onClick={handleFeedback} disabled={submittingFeedback}
                    className="px-6 py-2.5 rounded-xl text-white font-medium btn-gradient disabled:opacity-50">
                    {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
