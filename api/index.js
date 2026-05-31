
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

let isConnected = false

const connectDB = async () => {
  if (isConnected) return
  await mongoose.connect(process.env.MONGO_URI)
  isConnected = true
}

app.use('/api/reservations', async (req, res, next) => {
  await connectDB()
  next()
})

app.use('/api/reservations', require('../routes/reservations'))

module.exports = app