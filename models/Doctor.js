const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, required: true },
  contactNumber: { type: String, required: true },
  channelingFee: { type: Number, required: true }
});

module.exports = mongoose.model('Doctor', doctorSchema);