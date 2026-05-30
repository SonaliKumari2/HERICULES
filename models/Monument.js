/** Monument model — indexes: state, category (see EXPLORE.md). */
const mongoose = require('mongoose');

const monumentSchema = new mongoose.Schema(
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

monumentSchema.index({ state: 1 });
monumentSchema.index({ category: 1 });
monumentSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Monument', monumentSchema);
