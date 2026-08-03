require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('../config/db');

const authRoutes = require('../routes/authRoutes');
const barangRoutes = require('../routes/barangRoutes');
const claimRoutes = require('../routes/claimRoutes');
const teamPhotoRoutes = require('../routes/teamPhotoRoutes');
const dashboardRoutes = require('../routes/dashboardRoutes');
const informasiRoutes = require('../routes/informasiRoutes');
const aspirasiRoutes = require('../routes/aspirasiRoutes');
const notifikasiRoutes = require('../routes/notifikasiRoutes');
const settingRoutes = require('../routes/settingRoute');

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// pastikan DB connect sebelum request diproses
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed' });
  }
});

app.get('/', (req, res) => {
  res.send('Server Backend UAS Kelompok 3 Berjalan dan Terhubung ke Database!');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/barang', barangRoutes);
app.use('/api/claim', claimRoutes);
app.use('/api/team-photos', teamPhotoRoutes);
app.use('/api/informasi', informasiRoutes);
app.use('/api/aspirasi', aspirasiRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/notifikasi', notifikasiRoutes);
app.use('/api/settings', settingRoutes);

module.exports = app;