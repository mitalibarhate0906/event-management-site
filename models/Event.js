import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: [true, 'Please provide the event name'],
    trim: true
  },
  clientName: {
    type: String,
    required: [true, 'Please provide the client name'],
    trim: true
  },
  eventType: {
    type: String,
    required: [true, 'Please provide the event type'],
    trim: true
  },
  eventDate: {
    type: Date,
    required: [true, 'Please provide the event date']
  },
  venue: {
    type: String,
    required: [true, 'Please provide the venue'],
    trim: true
  },
  budget: {
    type: Number,
    required: [true, 'Please provide the budget'],
    default: 0
  },
  assignedTeam: {
    type: String,
    trim: true,
    default: 'Aurelian Concierge Team'
  },
  status: {
    type: String,
    enum: ['Planning', 'Ongoing', 'Completed', 'Cancelled'],
    default: 'Planning'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Event || mongoose.model('Event', EventSchema);
