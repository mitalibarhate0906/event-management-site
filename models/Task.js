import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  taskTitle: {
    type: String,
    required: [true, 'Please provide the task title'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  assignedEmployee: {
    type: String,
    required: [true, 'Please assign an employee'],
    trim: true
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  dueDate: {
    type: Date,
    required: [true, 'Please select a due date']
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Task || mongoose.model('Task', TaskSchema);
