const express = require('express')
const router = express.Router()
const Reservation = require('../models/Reservation')

// POST — nai reservation save karo
router.post('/', async (req, res) => {
  try {
    const reservation = new Reservation(req.body)
    await reservation.save()
    res.status(201).json({ message: '✅ Reservation saved!', data: reservation })
  } catch (err) {
    res.status(500).json({ message: '❌ Error', error: err.message })
  }
})

// GET — saari reservations dekho
router.get('/', async (req, res) => {
  try {
    const list = await Reservation.find().sort({ createdAt: -1 })
    res.json(list)
  } catch (err) {
    res.status(500).json({ message: '❌ Error', error: err.message })
  }
})

// DELETE — reservation delete karo
router.delete('/:id', async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id)
    res.json({ message: '✅ Deleted!' })
  } catch (err) {
    res.status(500).json({ message: '❌ Error', error: err.message })
  }
})

module.exports = router