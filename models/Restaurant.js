/** Restaurant model — indexes: city, cuisineType, rating (see EXPLORE.md). */
const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    cuisineType: { type: String, trim: true },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    image: { type: String, trim: true },
  },
  { timestamps: true }
);

restaurantSchema.index({ city: 1 });
restaurantSchema.index({ cuisineType: 1 });
restaurantSchema.index({ rating: -1 });
restaurantSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Restaurant', restaurantSchema);
