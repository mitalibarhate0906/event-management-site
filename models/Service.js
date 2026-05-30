import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a service or event title'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['Wedding', 'Party', 'Sport', 'Other'],
    default: 'Other'
  },
  description: {
    type: String,
    required: [true, 'Please provide a service description'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Please provide a service showcase image URL']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);
