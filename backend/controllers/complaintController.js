const Complaint = require('../models/Complaint');
const sendEmail = require('../utils/sendEmail');
const User = require('../models/User');

// @desc    Create a new complaint
// @route   POST /api/complaints/create
exports.createComplaint = async (req, res) => {
  try {
    const { title, category, description, priority, department, location, contactInfo } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({ success: false, message: 'Title, category, and description are required' });
    }

    const complaintData = {
      userId: req.user._id,
      title,
      category,
      description,
      priority: priority || 'Medium',
      department: department || 'General',
      location: location || '',
      contactInfo: contactInfo || '',
      statusHistory: [{ status: 'Pending', note: 'Complaint registered' }],
    };

    // Handle file upload
    if (req.file) {
      complaintData.attachment = `/uploads/${req.file.filename}`;
    }

    const complaint = await Complaint.create(complaintData);

    // Send confirmation email
    const user = await User.findById(req.user._id);
    await sendEmail({
      to: user.email,
      subject: `Complaint Registered - ${complaint.complaintId}`,
      html: `
        <h2>Complaint Registered Successfully</h2>
        <p>Dear ${user.name},</p>
        <p>Your complaint has been registered with the following details:</p>
        <table style="border-collapse:collapse;width:100%;max-width:500px;">
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Complaint ID</td><td style="padding:8px;border:1px solid #ddd;">${complaint.complaintId}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Title</td><td style="padding:8px;border:1px solid #ddd;">${complaint.title}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Category</td><td style="padding:8px;border:1px solid #ddd;">${complaint.category}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Status</td><td style="padding:8px;border:1px solid #ddd;">${complaint.status}</td></tr>
        </table>
        <p>You can track your complaint using ID: <strong>${complaint.complaintId}</strong></p>
      `,
    });

    res.status(201).json({ success: true, complaint });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ success: false, message: 'Server error creating complaint' });
  }
};

// @desc    Get current user's complaints
// @route   GET /api/complaints/my
exports.getMyComplaints = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = { userId: req.user._id };

    // Optional status filter
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const total = await Complaint.countDocuments(filter);
    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      complaints,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching complaints' });
  }
};

// @desc    Get single complaint by ID
// @route   GET /api/complaints/:id
exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('userId', 'name email phone');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Users can only view their own complaints (admins can view any)
    if (req.user.role !== 'admin' && complaint.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this complaint' });
    }

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Add feedback to a resolved complaint
// @route   PUT /api/complaints/feedback/:id
exports.addFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    if (complaint.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (complaint.status !== 'Resolved') {
      return res.status(400).json({ success: false, message: 'Can only add feedback to resolved complaints' });
    }

    complaint.feedback = { rating: parseInt(rating), comment: comment || '' };
    await complaint.save();

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Track complaint by complaint ID or email (public)
// @route   GET /api/complaints/track/:complaintId
exports.trackComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId })
      .populate('userId', 'name email');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Return limited public info
    res.json({
      success: true,
      complaint: {
        complaintId: complaint.complaintId,
        title: complaint.title,
        category: complaint.category,
        status: complaint.status,
        priority: complaint.priority,
        department: complaint.department,
        createdAt: complaint.createdAt,
        updatedAt: complaint.updatedAt,
        statusHistory: complaint.statusHistory,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
