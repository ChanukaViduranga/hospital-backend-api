const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const User = require('../models/User');

// අලුත් වෛද්‍යවරයෙක් ඇතුලත් කිරීම (POST)
router.post('/add', async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    const savedDoctor = await newDoctor.save();
    res.status(201).json({ message: "වෛද්‍යවරයා සාර්ථකව ඇතුලත් කරන ලදී!", doctor: savedDoctor });
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

// වෛද්‍යවරුන්ගේ විස්තර බැලීම (GET)
router.get('/', async (req, res) => {
  try {
    // userId එක හරහා Users table එකෙන් username එක සහ role එකත් අරන් එනවා
    const doctors = await Doctor.find().populate('userId', 'username role');
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

module.exports = router;