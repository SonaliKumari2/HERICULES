/** Cuisine model — indexes on state/city for regional cuisine filters. */
const mongoose = require('mongoose');

const cuisineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    state: { type: String, required: true, trim: true },
    city: { type: String, trim: true },
    category: { type: String, trim: true },
    image: { type: String, trim: true },
    rating: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true }
);

cuisineSchema.index({ state: 1 });
cuisineSchema.index({ city: 1 });
cuisineSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Cuisine', cuisineSchema);
