/** Seed script — demo hotels, restaurants, cuisines, monuments + admin/user accounts. */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');
const Cuisine = require('../models/Cuisine');
const Monument = require('../models/Monument');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hericule';

const hotels = [
  { name: 'Taj Lake Palace', city: 'Udaipur', state: 'Rajasthan', category: 'Heritage', rating: 4.9, description: 'Luxury palace hotel on Lake Pichola.', image: 'https://images.unsplash.com/photo-1566073771569-7754d4beca0b?w=800' },
  { name: 'Oberoi Amarvilas', city: 'Agra', state: 'Uttar Pradesh', category: 'Luxury', rating: 4.8, description: 'Five-star hotel with Taj Mahal views.', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800' },
  { name: 'Leela Palace Delhi', city: 'Delhi', state: 'Delhi', category: 'Luxury', rating: 4.7, description: 'Opulent stay in the diplomatic enclave.', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?w=800' },
];

const restaurants = [
  { name: 'Indian Accent', city: 'Delhi', state: 'Delhi', cuisineType: 'Modern Indian', rating: 4.8, description: 'Award-winning progressive Indian cuisine.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800' },
  { name: 'Karavalli', city: 'Bengaluru', state: 'Karnataka', cuisineType: 'Coastal', rating: 4.6, description: 'Coastal Karnataka and Kerala specialties.', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800' },
  { name: 'Bukhara', city: 'Delhi', state: 'Delhi', cuisineType: 'North Indian', rating: 4.7, description: 'Legendary tandoori restaurant since 1977.', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800' },
];

const cuisines = [
  { name: 'Hyderabadi Biryani', state: 'Telangana', city: 'Hyderabad', category: 'Main Course', rating: 4.9, description: 'Aromatic rice with spices and meat.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800' },
  { name: 'Dhokla', state: 'Gujarat', city: 'Ahmedabad', category: 'Snack', rating: 4.5, description: 'Steamed fermented chickpea cake.', image: 'https://images.unsplash.com/photo-1606491956689-2ea866e1d288?w=800' },
  { name: 'Rasgulla', state: 'West Bengal', city: 'Kolkata', category: 'Dessert', rating: 4.7, description: 'Soft cheese balls in sugar syrup.', image: 'https://images.unsplash.com/photo-1589301760014-d7f472b85b9f?w=800' },
];

const monuments = [
  { name: 'Taj Mahal', state: 'Uttar Pradesh', city: 'Agra', category: 'Mughal', rating: 5, description: 'UNESCO World Heritage marble mausoleum.', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800' },
  { name: 'Red Fort', state: 'Delhi', city: 'Delhi', category: 'Fort', rating: 4.8, description: 'Historic Mughal fort complex.', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800' },
  { name: 'Hampi', state: 'Karnataka', city: 'Hampi', category: 'Heritage', rating: 4.7, description: 'Vijayanagara Empire ruins.', image: 'https://images.unsplash.com/photo-1599661046280-ea9b99b5e965?w=800' },
];

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    Hotel.deleteMany(),
    Restaurant.deleteMany(),
    Cuisine.deleteMany(),
    Monument.deleteMany(),
    User.deleteMany({ email: { $in: ['admin@hericule.com', 'user@hericule.com'] } }),
  ]);

  await Hotel.insertMany(hotels);
  await Restaurant.insertMany(restaurants);
  await Cuisine.insertMany(cuisines);
  await Monument.insertMany(monuments);

  await User.create([
    { name: 'Admin', email: 'admin@hericule.com', password: 'admin123', role: 'admin' },
    { name: 'Demo User', email: 'user@hericule.com', password: 'user123', role: 'user' },
  ]);

  console.log('Seed complete.');
  console.log('Admin: admin@hericule.com / admin123');
  console.log('User:  user@hericule.com / user123');
  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
