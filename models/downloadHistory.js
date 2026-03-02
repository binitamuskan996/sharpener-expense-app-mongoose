const mongoose = require('mongoose');

const downloadSchema = new mongoose.Schema({
  fileURL: {
    type: String,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

module.exports = mongoose.model('DownloadedFile', downloadSchema);