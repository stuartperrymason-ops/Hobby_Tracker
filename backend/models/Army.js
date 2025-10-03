const mongoose = require('mongoose');

const ArmySchema = new mongoose.Schema({
  name: { type: String, required: true },
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true }
});

module.exports = mongoose.model('Army', ArmySchema);