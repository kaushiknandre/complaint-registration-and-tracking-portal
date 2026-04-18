/**
 * Seed script to create admin account and sample data.
 * Run: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Complaint = require('./models/Complaint');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/complaint_portal';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('[Seed] Connected to MongoDB');

    // Create admin account
    const existingAdmin = await User.findOne({ email: 'admin@portal.com' });
    if (!existingAdmin) {
      await User.create({
        name: 'Portal Admin',
        email: 'admin@portal.com',
        password: 'password123',
        role: 'admin',
        phone: '9999999999',
      });
      console.log('[Seed] Admin account created: admin@portal.com / password123');
    } else {
      console.log('[Seed] Admin account already exists');
    }

    // Create a sample user
    let sampleUser = await User.findOne({ email: 'user@test.com' });
    if (!sampleUser) {
      sampleUser = await User.create({
        name: 'John Doe',
        email: 'user@test.com',
        password: 'password123',
        role: 'user',
        phone: '8888888888',
      });
      console.log('[Seed] Sample user created: user@test.com / password123');
    }

    // Create sample complaints
    const complaintCount = await Complaint.countDocuments();
    if (complaintCount === 0) {
      const sampleComplaints = [
        {
          userId: sampleUser._id,
          title: 'Broken street light on Main Road',
          category: 'Electricity',
          description: 'The street light near the main intersection has been broken for 2 weeks. It causes safety issues at night.',
          priority: 'High',
          status: 'Pending',
          department: 'Electricity Board',
          location: '123 Main Road, City Center',
          contactInfo: '8888888888',
          statusHistory: [{ status: 'Pending', note: 'Complaint registered' }],
        },
        {
          userId: sampleUser._id,
          title: 'Water leakage in residential area',
          category: 'Water Supply',
          description: 'There is a major water leakage in the pipeline near Block B residential area. Water is being wasted continuously.',
          priority: 'High',
          status: 'Under Review',
          department: 'Water Department',
          location: 'Block B, Residential Colony',
          contactInfo: '8888888888',
          statusHistory: [
            { status: 'Pending', note: 'Complaint registered' },
            { status: 'Under Review', note: 'Assigned to Water Department' },
          ],
        },
        {
          userId: sampleUser._id,
          title: 'Pothole on highway connector road',
          category: 'Roads',
          description: 'A large pothole has formed on the highway connector road causing traffic issues and accidents.',
          priority: 'Medium',
          status: 'In Progress',
          department: 'Roads & Transport',
          location: 'Highway Connector, KM 12',
          contactInfo: '8888888888',
          statusHistory: [
            { status: 'Pending', note: 'Complaint registered' },
            { status: 'Under Review', note: 'Under review by Roads dept' },
            { status: 'In Progress', note: 'Repair work started' },
          ],
        },
        {
          userId: sampleUser._id,
          title: 'Garbage not collected for a week',
          category: 'Sanitation',
          description: 'The garbage collection team has not visited our area for the past week. Waste is piling up and causing health hazards.',
          priority: 'Medium',
          status: 'Resolved',
          department: 'Sanitation',
          location: 'Sector 5, Green Park',
          contactInfo: '8888888888',
          statusHistory: [
            { status: 'Pending', note: 'Complaint registered' },
            { status: 'In Progress', note: 'Team dispatched' },
            { status: 'Resolved', note: 'Garbage collected, regular schedule restored' },
          ],
        },
        {
          userId: sampleUser._id,
          title: 'Noise from construction site at night',
          category: 'Noise Complaint',
          description: 'Construction work is going on past midnight at the new commercial building site. This is causing disturbance to residents.',
          priority: 'Low',
          status: 'Rejected',
          department: 'General',
          location: 'Commercial Zone, Plot 45',
          contactInfo: '8888888888',
          statusHistory: [
            { status: 'Pending', note: 'Complaint registered' },
            { status: 'Rejected', note: 'Construction has valid permit for extended hours' },
          ],
        },
      ];

      for (const data of sampleComplaints) {
        await Complaint.create(data);
      }
      console.log(`[Seed] ${sampleComplaints.length} sample complaints created`);
    } else {
      console.log(`[Seed] ${complaintCount} complaints already exist, skipping`);
    }

    console.log('[Seed] Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error:', error.message);
    process.exit(1);
  }
};

seedData();
