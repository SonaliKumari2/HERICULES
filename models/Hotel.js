/**
 * Hotel model — indexes speed up dynamic filters (city, state, category, rating).
 * Without indexes MongoDB scans more documents; with indexes queries use B-tree lookup.
 */
const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    image: { type: String, trim: true },
  },
  { timestamps: true }
);

hotelSchema.index({ city: 1 });
hotelSchema.index({ state: 1 });
hotelSchema.index({ category: 1 });
hotelSchema.index({ rating: -1 });
hotelSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Hotel', hotelSchema);
