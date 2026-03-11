const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Property = require('./models/Property');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Property.deleteMany({});

  // Create admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@househunt.com',
    password: 'admin123',
    role: 'admin',
    phone: '+91 98765 00000'
  });

  // Create demo users
  const [user1, user2] = await User.create([
    { name: 'Priya Sharma', email: 'priya@example.com', password: 'user1234', phone: '+91 98765 11111' },
    { name: 'Rahul Verma', email: 'rahul@example.com', password: 'user1234', phone: '+91 98765 22222' }
  ]);

  // Create demo properties
  await Property.create([
    {
      title: 'Spacious 2BHK in Koramangala',
      description: 'Beautifully furnished 2BHK apartment in the heart of Koramangala. Walking distance to restaurants, cafes, and tech parks. Well-ventilated rooms with ample natural light.',
      type: 'apartment', price: 28000, priceType: 'monthly',
      location: { address: '5th Block, Koramangala', city: 'Bangalore', state: 'Karnataka', zipCode: '560034' },
      features: { bedrooms: 2, bathrooms: 2, area: 950, furnished: true, parking: true, petFriendly: false },
      amenities: ['WiFi', 'AC', 'Security', 'Power Backup', 'Lift'],
      images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80'],
      owner: user1._id, status: 'approved'
    },
    {
      title: 'Modern Studio near Bandra',
      description: 'Compact, smartly designed studio apartment perfect for working professionals. Fully furnished with modular kitchen.',
      type: 'studio', price: 22000, priceType: 'monthly',
      location: { address: 'Bandra West, Near Carter Road', city: 'Mumbai', state: 'Maharashtra', zipCode: '400050' },
      features: { bedrooms: 1, bathrooms: 1, area: 450, furnished: true, parking: false, petFriendly: true },
      amenities: ['WiFi', 'AC', 'CCTV', 'Gym'],
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
      owner: user1._id, status: 'approved'
    },
    {
      title: 'Independent 3BHK Villa in Jubilee Hills',
      description: 'Luxurious independent villa with private garden, modern interiors, and 24/7 security. Ideal for families.',
      type: 'villa', price: 65000, priceType: 'monthly',
      location: { address: 'Road No. 36, Jubilee Hills', city: 'Hyderabad', state: 'Telangana', zipCode: '500033' },
      features: { bedrooms: 3, bathrooms: 3, area: 2200, furnished: true, parking: true, petFriendly: true },
      amenities: ['WiFi', 'AC', 'Swimming Pool', 'Security', 'Balcony', 'Parking'],
      images: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80'],
      owner: user2._id, status: 'approved'
    },
    {
      title: 'Cozy 1BHK in Aundh',
      description: 'Neat and clean 1BHK flat in a peaceful locality. Close to Aundh market and bus stops.',
      type: 'apartment', price: 14000, priceType: 'monthly',
      location: { address: 'Aundh, Near D-Mart', city: 'Pune', state: 'Maharashtra', zipCode: '411007' },
      features: { bedrooms: 1, bathrooms: 1, area: 620, furnished: false, parking: true, petFriendly: false },
      amenities: ['Water 24/7', 'Security', 'Power Backup'],
      images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'],
      owner: user2._id, status: 'approved'
    },
    {
      title: 'Premium Condo in Adyar',
      description: 'High-end condo with sea view from terrace. Part of a premium gated community with world-class amenities.',
      type: 'condo', price: 45000, priceType: 'monthly',
      location: { address: 'Adyar, Near Besant Nagar Beach', city: 'Chennai', state: 'Tamil Nadu', zipCode: '600020' },
      features: { bedrooms: 3, bathrooms: 2, area: 1600, furnished: true, parking: true, petFriendly: false },
      amenities: ['WiFi', 'AC', 'Gym', 'Swimming Pool', 'Lift', 'CCTV', 'Security'],
      images: ['https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=800&q=80'],
      owner: user1._id, status: 'approved'
    },
    {
      title: 'Budget 2BHK in Dwarka',
      description: 'Affordable and spacious 2BHK in Dwarka Sector 12. Good metro connectivity. Ideal for families.',
      type: 'house', price: 18000, priceType: 'monthly',
      location: { address: 'Sector 12, Dwarka', city: 'Delhi', state: 'Delhi', zipCode: '110078' },
      features: { bedrooms: 2, bathrooms: 1, area: 850, furnished: false, parking: true, petFriendly: false },
      amenities: ['Water 24/7', 'Balcony'],
      images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80'],
      owner: user2._id, status: 'pending'
    }
  ]);

  console.log('✅ Seed complete!');
  console.log('Admin: admin@househunt.com / admin123');
  console.log('User 1: priya@example.com / user1234');
  console.log('User 2: rahul@example.com / user1234');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
