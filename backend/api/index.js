require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('../src/config/db');

const authRoutes = require('../src/routes/authRoutes');
const barangRoutes = require('../src/routes/barangRoutes');
const claimRoutes = require('../src/routes/claimRoutes');
const teamPhotoRoutes = require('../src/routes/teamPhotoRoutes');
const dashboardRoutes = require('../src/routes/dashboardRoutes');
const informasiRoutes = require('../src/routes/informasiRoutes');
const aspirasiRoutes = require('../src/routes/aspirasiRoutes');
const notifikasiRoutes = require('../src/routes/notifikasiRoutes');
const settingRoutes = require('../src/routes/settingRoute');

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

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