const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// අලුත් චැනල් කිරීමක් ඇතුලත් කිරීම (POST)
router.post('/add', async (req, res) => {
  try {
    const newAppointment = new Appointment(req.body);
    const savedAppointment = await newAppointment.save();
    res.status(201).json({ message: "චැනල් කිරීම සාර්ථකයි!", appointment: savedAppointment });
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

// චැනල් කිරීම් විස්තර බැලීම (GET)
router.get('/', async (req, res) => {
  try {
    // Patient සහ Doctor ගේ විස්තරත් මේ එක්කම අරන් එනවා
    const appointments = await Appointment.find()
      .populate('patientId', 'fullName contactNumber')
      .populate('doctorId', 'specialization');
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ error: "දෝෂයක් මතු විය", details: error.message });
  }
});

module.exports = router;