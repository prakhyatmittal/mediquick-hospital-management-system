require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { initDb } = require('./src/db');
const { createAuthRouter } = require('./src/routes/auth');
const createDoctorsRouter = require('./src/routes/doctors');
const createAppointmentsRouter = require('./src/routes/appointments');
const createPrescriptionsRouter = require('./src/routes/prescriptions');
const createPatientsRouter = require('./src/routes/patients');

async function main() {
  const db = await initDb();

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (req, res) => res.json({ ok: true, service: 'mediquick-backend' }));

  app.use('/api/auth', createAuthRouter(db));
  app.use('/api/doctors', createDoctorsRouter(db));
  app.use('/api/appointments', createAppointmentsRouter(db));
  app.use('/api/prescriptions', createPrescriptionsRouter(db));
  app.use('/api/patients', createPatientsRouter(db));

  // Fallback error handler so unexpected errors return JSON, not an HTML stack trace.
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`MediQuick API listening on port ${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
