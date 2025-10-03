const mongoose = require('mongoose');

const ModelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  army: { type: mongoose.Schema.Types.ObjectId, ref: 'Army', required: true },
  printed: { type: Boolean, default: false },
  painted: { type: Boolean, default: false },
  based: { type: Boolean, default: false },
  gameReady: { type: Boolean, default: false },
  imageUrl: { type: String },
  stlUrl: { type: String }
});

module.exports = mongoose.model('Model', ModelSchema);