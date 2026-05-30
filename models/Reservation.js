const mongoose = require('mongoose')

const reservationSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  phone:     { type: String },
  date:      { type: String, required: true },
  time:      { type: String },
  guests:    { type: String },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Reservation', reservationSchema)