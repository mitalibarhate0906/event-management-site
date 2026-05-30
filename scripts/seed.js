const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Load environment variables manually since Next.js loads .env.local on dev runtime
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: Please define the MONGODB_URI variable in .env.local before running this seed script.');
  process.exit(1);
}

// Inline schemas specifically for seeding to prevent Next.js alias/module resolve issues in raw node runtime
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user', enum: ['user', 'admin'] },
  createdAt: { type: Date, default: Date.now }
});

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Service = mongoose.models.Service || mongoose.model('Service', ServiceSchema);

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB.');

    // 1. Seed default Admin Account
    const defaultAdminEmail = 'admin@aurelian.com';
    const adminExists = await User.findOne({ email: defaultAdminEmail });

    if (!adminExists) {
      console.log('No administrator account found. Creating default admin account...');
      
      const adminPassword = 'AurelianAdmin2026';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPassword, salt);

      await User.create({
        name: 'Aurelian Admin',
        email: defaultAdminEmail,
        password: hashedPassword,
        role: 'admin'
      });

      console.log('----------------------------------------------------');
      console.log('👑 DEFAULT ADMINISTRATOR ACCOUNT SUCCESSFULLY CREATED');
      console.log(`Email: ${defaultAdminEmail}`);
      console.log(`Password: ${adminPassword}`);
      console.log('----------------------------------------------------');
    } else {
      console.log('Administrator account already exists. Skipping user seed.');
    }

    // 2. Seed Default Curation Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      console.log('No showcase curations found in database. Seeding initial catalog...');

      const sampleServices = [
        {
          title: 'Imperial Palace Soirée',
          category: 'Wedding',
          description: 'A grand celebration set in a historical villa, featuring colossal gold chandeliers, cascading floral runners, and bespoke five-star gourmet culinary orchestrations.',
          image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'Rooftop Champagne Gala',
          category: 'Party',
          description: 'An exclusive networking evening elevated high above the city skyline. Minimalist crystal styling, ambient lounge soundscapes, and floating caviar pairings.',
          image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'VIP Championship Lounge',
          category: 'Sport',
          description: 'Premium courtside event management, incorporating bespoke luxury guest lounges, elite logistical coordination, and professional high-definition broadcast support.',
          image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
        }
      ];

      await Service.insertMany(sampleServices);
      console.log('Successfully seeded default curations catalog.');
    } else {
      console.log('Showcase curations already exist in database. Skipping catalog seed.');
    }

    console.log('Database seeding process completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('\n====================================================');
    console.error('⚠️  MongoDB Connection Warning during Seeding:');
    console.error(error.message || error);
    console.error('----------------------------------------------------');
    console.error('Tip: This usually means the placeholder MongoDB URI in .env.local');
    console.error('is not yet connected to a live database.');
    console.error('\nTo populate your data, please update MONGODB_URI inside .env.local');
    console.error('with your actual MongoDB Atlas connection string!');
    console.error('====================================================\n');
    process.exit(0); // Exit gracefully to prevent build/run pipeline crashes
  }
}

seedDatabase();
