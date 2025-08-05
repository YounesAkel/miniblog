const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: String,
  tags: [String],
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
}, { timestamps: true });
PostSchema.index({ title: 'text', content: 'text' });
module.exports = mongoose.model('Post', PostSchema);