const express = require('express');
const { doctorPublic } = require('./auth');

function createDoctorsRouter(db) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const doctors = db.prepare('SELECT * FROM doctors ORDER BY name').all();
    res.json(doctors.map(doctorPublic));
  });

  router.get('/:id', (req, res) => {
    const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.params.id);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found.' });
    res.json(doctorPublic(doctor));
  });

  return router;
}

module.exports = createDoctorsRouter;
