const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Travail', 'Personnel', 'Urgent', 'Idees'],
    default: 'Personnel',
  },
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);