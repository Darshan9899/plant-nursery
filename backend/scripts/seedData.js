const fs = require('fs');
const path = require('path');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Created uploads directory');
}

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Plant = require('../models/Plant');
const Service = require('../models/Service');
const Booking = require('../models/Booking');

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/plant_nursery';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Plant.deleteMany({});
    await Service.deleteMany({});
    await Booking.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const superAdmin = await User.create({
      firstName: 'Admin',
      lastName: 'Super',
      email: 'superadmin@example.com',
      phone: '1234567890',
      password: 'password123',
      role: 'super_admin'
    });

    const userAdmin = await User.create({
      firstName: 'Manager',
      lastName: 'Nursery',
      email: 'admin@example.com',
      phone: '1234567890',
      password: 'password123',
      role: 'user_admin',
      createdBy: superAdmin._id
    });

    const customer = await User.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'customer@example.com',
      phone: '1234567890',
      password: 'password123',
      role: 'customer'
    });

    console.log('Created users');

    // Create plants
    const plants = [
      {
        plantName: 'Monstera Deliciosa',
        category: 'Indoor Plants',
        price: 45.99,
        stock: 50,
        image: '/uploads/monstera.jpg',
        description: 'A stunning Swiss cheese plant with beautiful split leaves. Perfect for adding tropical vibes to your home.',
        careInstructions: {
          watering: 'Every 1-2 weeks',
          sunlight: 'Bright indirect light',
          temperature: '65-85°F',
          humidity: 'High humidity preferred'
        },
        ratings: 4.5,
        numberOfReviews: 12,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Pothos (Devil\'s Ivy)',
        category: 'Indoor Plants',
        price: 19.99,
        stock: 100,
        image: '/uploads/pothos.jpg',
        description: 'Easy to care for trailing plant with heart-shaped leaves. Perfect for beginners and hanging baskets.',
        careInstructions: {
          watering: 'When soil feels dry',
          sunlight: 'Low to bright indirect light',
          temperature: '65-80°F',
          humidity: 'Moderate'
        },
        ratings: 4.8,
        numberOfReviews: 24,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Snake Plant (Sansevieria)',
        category: 'Indoor Plants',
        price: 29.99,
        stock: 75,
        image: '/uploads/snake-plant.jpg',
        description: 'Ultra-hardy succulent with distinctive vertical leaves. Excellent air purifier for any room.',
        careInstructions: {
          watering: 'Every 3-4 weeks',
          sunlight: 'Low to bright light',
          temperature: '60-80°F',
          humidity: 'Low to moderate'
        },
        ratings: 4.7,
        numberOfReviews: 18,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Fiddle Leaf Fig',
        category: 'Indoor Plants',
        price: 59.99,
        stock: 30,
        image: '/uploads/fiddle.jpg',
        description: 'Trendy large-leafed plant that makes a stunning statement piece in any space.',
        careInstructions: {
          watering: 'Once a week',
          sunlight: 'Bright indirect light',
          temperature: '65-75°F',
          humidity: 'Moderate to high'
        },
        ratings: 4.3,
        numberOfReviews: 15,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Sunflower',
        category: 'Flower Plants',
        price: 24.99,
        stock: 60,
        image: '/uploads/sunflower.jpg',
        description: 'Bright and cheerful sunflowers that bring joy and sunshine to your garden or home.',
        careInstructions: {
          watering: 'Daily during growing season',
          sunlight: 'Full sun (6+ hours)',
          temperature: '65-75°F',
          humidity: 'Moderate'
        },
        ratings: 4.6,
        numberOfReviews: 20,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Aloe Vera',
        category: 'Medicinal Plants',
        price: 16.99,
        stock: 120,
        image: '/uploads/aloe.jpg',
        description: 'Medicinal succulent known for its healing gel. Great for skin care and very easy to grow.',
        careInstructions: {
          watering: 'Rarely (every 2-3 weeks)',
          sunlight: 'Bright light',
          temperature: '55-80°F',
          humidity: 'Low'
        },
        ratings: 4.9,
        numberOfReviews: 30,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Basil',
        category: 'Medicinal Plants',
        price: 12.99,
        stock: 80,
        image: '/uploads/basil.jpg',
        description: 'Fresh aromatic herb perfect for cooking. Easy to grow indoors on a sunny windowsill.',
        careInstructions: {
          watering: 'Keep soil moist',
          sunlight: 'Bright light (6+ hours)',
          temperature: '65-75°F',
          humidity: 'Moderate'
        },
        ratings: 4.7,
        numberOfReviews: 16,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Japanese Maple Bonsai',
        category: 'Bonsai Plants',
        price: 99.99,
        stock: 15,
        image: '/uploads/bonsai.jpg',
        description: 'Delicate and beautiful bonsai with stunning foliage. Requires careful attention but worth the effort.',
        careInstructions: {
          watering: 'Daily in growing season',
          sunlight: 'Bright indirect light',
          temperature: '50-70°F',
          humidity: 'High'
        },
        ratings: 4.4,
        numberOfReviews: 8,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Rose Bush',
        category: 'Outdoor Plants',
        price: 34.99,
        stock: 40,
        image: '/uploads/rose.jpg',
        description: 'Classic roses in various colors. Perfect for gardens and outdoor arrangements.',
        careInstructions: {
          watering: 'Deeply once a week',
          sunlight: 'Full sun (6+ hours)',
          temperature: '60-70°F',
          humidity: 'Moderate'
        },
        ratings: 4.8,
        numberOfReviews: 22,
        createdBy: userAdmin._id
      },
      {
        plantName: 'Jasmine Vine',
        category: 'Outdoor Plants',
        price: 27.99,
        stock: 35,
        image: '/uploads/jasmine.jpg',
        description: 'Fragrant climbing vine with beautiful white flowers. Great for trellises and fences.',
        careInstructions: {
          watering: 'Regular watering',
          sunlight: 'Full to partial sun',
          temperature: '60-75°F',
          humidity: 'Moderate to high'
        },
        ratings: 4.6,
        numberOfReviews: 14,
        createdBy: userAdmin._id
      }
    ];

    await Plant.insertMany(plants);
    console.log('Created plants');

    // Create services
    const services = [
      {
        serviceName: 'Gardening',
        description: 'Professional gardening services for planting, weeding, and basic garden maintenance.',
        price: 49.99,
        duration: '2 hours',
        image: '/uploads/gardening-service.jpg',
        createdBy: userAdmin._id
      },
      {
        serviceName: 'Landscaping',
        description: 'Complete landscape design and installation for residential and commercial spaces.',
        price: 199.99,
        duration: 'Full day',
        image: '/uploads/landscaping-service.jpg',
        createdBy: userAdmin._id
      },
      {
        serviceName: 'Plant Maintenance',
        description: 'Regular plant care, pruning, and health monitoring for your indoor and outdoor plants.',
        price: 39.99,
        duration: '1 hour',
        image: '/uploads/maintenance-service.jpg',
        createdBy: userAdmin._id
      },
      {
        serviceName: 'Pot Decoration',
        description: 'Creative pot decoration and arrangement to enhance your plant display.',
        price: 29.99,
        duration: '1 hour',
        image: '/uploads/decoration-service.jpg',
        createdBy: userAdmin._id
      },
      {
        serviceName: 'Home Delivery',
        description: 'Safe and timely delivery of plants directly to your doorstep.',
        price: 15.99,
        duration: 'Express delivery',
        image: '/uploads/delivery-service.jpg',
        createdBy: userAdmin._id
      }
    ];

    await Service.insertMany(services);
    console.log('Created services');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
