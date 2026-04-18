const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getMyComplaints,
  getComplaint,
  addFeedback,
  trackComplaint,
} = require('../controllers/complaintController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route for tracking
router.get('/track/:complaintId', trackComplaint);

// Protected routes
router.post('/create', protect, upload.single('attachment'), createComplaint);
router.get('/my', protect, getMyComplaints);
router.get('/:id', protect, getComplaint);
router.put('/feedback/:id', protect, addFeedback);

module.exports = router;
