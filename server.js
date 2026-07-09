const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // JSON data කියවන්න පහසුකම

// MongoDB Connection
const uri = process.env.MONGO_URI;
mongoose.connect(uri)
  .then(() => console.log("MongoDB Database !"))
  .catch((err) => console.log("Database Error:", err));

  // Routes සම්බන්ධ කිරීම
const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const billRoutes = require('./routes/billRoutes');

app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/bills', billRoutes);

// Basic Route (server ek vadada balima)
app.get('/', (req, res) => {
  res.send("Hospital Management System Backend is Running...");
});

// Server Start kirima
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server is Port ${port} running...`);
});

// Vercel එක සඳහා Export කිරීම
module.exports = app;