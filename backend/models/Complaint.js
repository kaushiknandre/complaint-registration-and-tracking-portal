const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Complaint title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Infrastructure',
        'Water Supply',
        'Electricity',
        'Roads',
        'Sanitation',
        'Public Safety',
        'Noise Complaint',
        'Environmental',
        'Government Services',
        'Other',
      ],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending',
    },
    department: {
      type: String,
      default: 'General',
    },
    attachment: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    contactInfo: {
      type: String,
      default: '',
    },
    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, default: '' },
    },
    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        note: { type: String, default: '' },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Generate unique complaint ID before save
complaintSchema.pre('validate', async function () {
  if (this.isNew && !this.complaintId) {
    const count = await mongoose.model('Complaint').countDocuments();
    const year = new Date().getFullYear();
    this.complaintId = `CMP-${year}-${String(count + 1).padStart(5, '0')}`;
  }
});

module.exports = mongoose.model('Complaint', complaintSchema);
