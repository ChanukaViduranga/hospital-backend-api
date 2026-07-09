const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient'); // අපි කලින් හදපු Patient Model එක 

// 1. අලුත් රෝගියෙක් ඇතුලත් කිරීම (Add a new Patient - POST Request)
router.post('/add', async (req, res) => {
  try {
    const newPatient = new Patient(req.body); // Frontend එකෙන් එන දත්ත වලින් අලුත් Patient කෙනෙක් හදනවා
    const savedPatient = await newPatient.save(); // ඒ දත්ත Database එකේ සේව් කරනවා
    res.status(201).json({ message: "රෝගියා සාර්ථකව ඇතුලත් කරන ලදී!", patient: savedPatient });
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

// 2. රෝගීන්ගේ විස්තර බැලීම (Get all Patients - GET Request)
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find(); // Database එකේ ඉන්න ඔක්කොම රෝගීන්ව හොයනවා
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ error: " Error massage", details: error.message });
  }
});

module.exports = router;