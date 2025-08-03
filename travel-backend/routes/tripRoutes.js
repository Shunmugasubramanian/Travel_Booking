// routes/tripRoutes.js
const express = require('express');
const Trip = require('../models/Trip');
const router = express.Router();

// Get all trips
router.get('/', async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
});

// Add new trip
router.post('/', async (req, res) => {
  const newTrip = new Trip(req.body);
  await newTrip.save();
  res.status(201).json(newTrip);
});

module.exports = router;
