import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Don't redirect if already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ===== Auth APIs =====
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const changePassword = (data) => API.put('/auth/change-password', data);
export const forgotPassword = (data) => API.post('/auth/forgot-password', data);
export const resetPassword = (token, data) => API.post(`/auth/reset-password/${token}`, data);

// ===== Complaint APIs =====
export const createComplaint = (formData) =>
  API.post('/complaints/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const getMyComplaints = (params) => API.get('/complaints/my', { params });
export const getComplaint = (id) => API.get(`/complaints/${id}`);
export const addFeedback = (id, data) => API.put(`/complaints/feedback/${id}`, data);
export const trackComplaint = (complaintId) => API.get(`/complaints/track/${complaintId}`);

// ===== Admin APIs =====
export const getAdminComplaints = (params) => API.get('/admin/complaints', { params });
export const updateComplaintStatus = (id, data) => API.put(`/admin/status/${id}`, data);
export const deleteComplaint = (id) => API.delete(`/admin/complaints/${id}`);
export const getAdminStats = () => API.get('/admin/stats');
export const getAdminUsers = (params) => API.get('/admin/users', { params });
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);
export const exportComplaints = () =>
  API.get('/admin/export', { responseType: 'blob' });

export default API;
