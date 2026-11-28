const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 100 },
    content: { type: String, required: [true, 'Content is required'], trim: true, maxlength: 5000 }
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model('Note', noteSchema);
