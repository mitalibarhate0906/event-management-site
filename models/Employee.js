import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide the employee name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide the employee email'],
    trim: true,
    lowercase: true,
    unique: true
  },
  phone: {
    type: String,
    trim: true
  },
  designation: {
    type: String,
    required: [true, 'Please provide the employee designation'],
    trim: true
  },
  profileImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Employee || mongoose.model('Employee', EmployeeSchema);
