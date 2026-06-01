import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Please provide your full name'],
    trim: true
  },
  email: { 
    type: String, 
    required: [true, 'Please provide your email address'],
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please fill a valid email address'
    ]
  },
  phone: { 
    type: String,
    required: [true, 'Please provide a contact phone number'],
    trim: true
  },
  eventType: { 
    type: String,
    required: [true, 'Please select an event category'],
    enum: ['Wedding', 'Party', 'Sport', 'Other'],
    default: 'Other'
  },
  budget: {
    type: Number,
    default: null
  },
  eventDate: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'In Progress', 'Confirmed', 'Completed', 'Rejected'],
    default: 'New'
  },
  message: { 
    type: String, 
    required: [true, 'Please outline your details or question'],
    trim: true
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
