const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');

// අලුත් බිල්පතක් නිකුත් කිරීම (POST)
router.post('/add', async (req, res) => {
  try {
    const newBill = new Bill(req.body);
    const savedBill = await newBill.save();
    res.status(201).json({ message: "බිල්පත සාර්ථකව නිකුත් කරන ලදී!", bill: savedBill });
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

// බිල්පත් විස්තර බැලීම (GET)
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate('patientId', 'fullName')
      .populate('appointmentId', 'appointmentDate status');
    res.status(200).json(bills);
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

module.exports = router;