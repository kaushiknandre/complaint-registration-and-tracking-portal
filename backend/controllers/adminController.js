const Complaint = require('../models/Complaint');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

// @desc    Get all complaints (admin)
// @route   GET /api/admin/complaints
exports.getAllComplaints = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { complaintId: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const total = await Complaint.countDocuments(filter);
    const complaints = await Complaint.find(filter)
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      complaints,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update complaint status (admin)
// @route   PUT /api/admin/status/:id
exports.updateStatus = async (req, res) => {
  try {
    const { status, note, department } = req.body;
    const complaint = await Complaint.findById(req.params.id).populate('userId', 'name email');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const oldStatus = complaint.status;

    if (status) {
      complaint.status = status;
      complaint.statusHistory.push({
        status,
        note: note || `Status changed from ${oldStatus} to ${status}`,
        changedAt: new Date(),
      });
    }

    if (department) {
      complaint.department = department;
    }

    await complaint.save();

    // Send email notification about status update
    if (status && complaint.userId && complaint.userId.email) {
      await sendEmail({
        to: complaint.userId.email,
        subject: `Complaint ${complaint.complaintId} - Status Updated to ${status}`,
        html: `
          <h2>Complaint Status Updated</h2>
          <p>Dear ${complaint.userId.name},</p>
          <p>Your complaint <strong>${complaint.complaintId}</strong> status has been updated:</p>
          <p><strong>${oldStatus}</strong> → <strong style="color:#4f46e5;">${status}</strong></p>
          ${note ? `<p><em>Note: ${note}</em></p>` : ''}
          <p>Log in to the portal for more details.</p>
        `,
      });
    }

    // Emit socket event for real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('complaint-updated', {
        complaintId: complaint._id,
        status: complaint.status,
        complaintIdStr: complaint.complaintId,
      });
    }

    res.json({ success: true, complaint });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete complaint (admin)
// @route   DELETE /api/admin/complaints/:id
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    res.json({ success: true, message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get dashboard statistics (admin)
// @route   GET /api/admin/stats
exports.getStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: 'Pending' });
    const underReview = await Complaint.countDocuments({ status: 'Under Review' });
    const inProgress = await Complaint.countDocuments({ status: 'In Progress' });
    const resolved = await Complaint.countDocuments({ status: 'Resolved' });
    const rejected = await Complaint.countDocuments({ status: 'Rejected' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Category-wise breakdown
    const categoryStats = await Complaint.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Monthly complaints for current year
    const currentYear = new Date().getFullYear();
    const monthlyStats = await Complaint.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Fill in missing months
    const monthlyData = Array.from({ length: 12 }, (_, i) => {
      const found = monthlyStats.find((m) => m._id === i + 1);
      return { month: i + 1, count: found ? found.count : 0 };
    });

    // Priority breakdown
    const priorityStats = await Complaint.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } },
    ]);

    // Recent complaints
    const recentComplaints = await Complaint.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalComplaints,
        pending,
        underReview,
        inProgress,
        resolved,
        rejected,
        totalUsers,
        categoryStats,
        monthlyData,
        priorityStats,
        recentComplaints,
      },
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await User.countDocuments();
    const users = await User.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete user (admin)
// @route   DELETE /api/admin/users/:id
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete admin user' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Export complaints as CSV
// @route   GET /api/admin/export
exports.exportComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate('userId', 'name email').lean();

    // Build CSV
    const headers = 'Complaint ID,Title,Category,Priority,Status,Department,User,Email,Created At\n';
    const rows = complaints.map((c) =>
      `"${c.complaintId}","${c.title}","${c.category}","${c.priority}","${c.status}","${c.department}","${c.userId?.name || 'N/A'}","${c.userId?.email || 'N/A'}","${new Date(c.createdAt).toLocaleDateString()}"`
    ).join('\n');

    const csv = headers + rows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=complaints_export.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error exporting' });
  }
};
