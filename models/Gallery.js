import mongoose from 'mongoose';

const GallerySchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: [true, 'Please provide an image URL']
  },
  category: {
    type: String,
    required: [true, 'Please provide an image category'],
    default: 'General'
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema);
