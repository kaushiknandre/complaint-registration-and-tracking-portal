const express = require('express');
const router = express.Router();
const {
  getAllComplaints,
  updateStatus,
  deleteComplaint,
  getStats,
  getAllUsers,
  deleteUser,
  exportComplaints,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

router.get('/complaints', getAllComplaints);
router.put('/status/:id', updateStatus);
router.delete('/complaints/:id', deleteComplaint);
router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/export', exportComplaints);

module.exports = router;
