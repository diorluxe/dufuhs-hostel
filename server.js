const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (mock - would need actual MongoDB setup)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hostel-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Student Schema
const studentSchema = new mongoose.Schema({
  registrationNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  department: String,
  year: Number,
  hostelAllocated: String,
  roomAllocated: String,
  status: { type: String, default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', studentSchema);

// Application Schema
const applicationSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  hostelType: { type: String, required: true },
  roomType: String,
  specialRequests: String,
  emergencyContact: {
    name: String,
    phone: String,
    relation: String
  },
  status: { type: String, default: 'pending' },
  submittedAt: { type: Date, default: Date.now }
});

const Application = mongoose.model('Application', applicationSchema);

// Routes

// Student Registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { registrationNumber, name, email, phone, department, year } = req.body;
    
    const existingStudent = await Student.findOne({ 
      $or: [{ registrationNumber }, { email }] 
    });
    
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists' });
    }
    
    const student = new Student({
      registrationNumber,
      name,
      email,
      phone,
      department,
      year
    });
    
    await student.save();
    
    const token = jwt.sign(
      { id: student._id, registrationNumber: student.registrationNumber },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    
    res.status(201).json({
      message: 'Student registered successfully',
      token,
      student: {
        id: student._id,
        name: student.name,
        registrationNumber: student.registrationNumber
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Student Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { registrationNumber } = req.body;
    
    const student = await Student.findOne({ registrationNumber });
    
    if (!student) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: student._id, registrationNumber: student.registrationNumber },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    
    res.json({
      message: 'Login successful',
      token,
      student: {
        id: student._id,
        name: student.name,
        registrationNumber: student.registrationNumber,
        hostelAllocated: student.hostelAllocated,
        roomAllocated: student.roomAllocated
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Submit Application
app.post('/api/applications', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const student = await Student.findById(decoded.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    const application = new Application({
      studentId: student._id,
      ...req.body
    });
    
    await application.save();
    
    res.status(201).json({
      message: 'Application submitted successfully',
      applicationId: application._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get Available Rooms (Mock data)
app.get('/api/rooms', (req, res) => {
  const mockRooms = [
    { id: 'A-1-201', block: 'A', floor: 1, room: 201, beds: 8, available: true },
    { id: 'A-1-202', block: 'A', floor: 1, room: 202, beds: 8, available: true },
    // Add more mock rooms...
  ];
  
  res.json(mockRooms);
});

// Allocate Room
app.post('/api/rooms/allocate', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const { roomId } = req.body;
    
    const student = await Student.findById(decoded.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    // Update student with room allocation
    student.roomAllocated = roomId;
    await student.save();
    
    res.json({
      message: 'Room allocated successfully',
      roomId,
      student: {
        name: student.name,
        registrationNumber: student.registrationNumber,
        roomAllocated: student.roomAllocated
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Admin Routes (simplified)
app.get('/api/admin/dashboard', (req, res) => {
  // Mock dashboard data
  res.json({
    totalStudents: 450,
    availableRooms: 120,
    pendingApplications: 25,
    occupiedRooms: 330
  });
});

app.listen(PORT, () => {
  console.log(`Hostel API server running on port ${PORT}`);
});

module.exports = app;