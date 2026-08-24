const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');
const { genId } = require('./auth');

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function displayStatus(appointment) {
  if (appointment.status === 'cancelled') return 'cancelled';
  if (appointment.date < todayStr()) return 'completed';
  return appointment.status;
}

function appointmentWithDoctor(row) {
  return {
    id: row.id,
    date: row.date,
    time: row.time,
    reason: row.reason,
    status: displayStatus(row),
    doctorId: row.doctor_id,
    doctorName: row.doctor_name,
    specialization: row.specialization,
    hasPrescription: !!row.has_prescription,
  };
}

function createAppointmentsRouter(db) {
  const router = express.Router();

  // ---- Patient: book, list own, cancel ----

  router.post('/', requireAuth, requireRole('patient'), (req, res) => {
    const { doctorId, date, time, reason } = req.body || {};
    if (!doctorId || !date || !time) {
      return res.status(400).json({ error: 'Doctor, date, and time are required.' });
    }
    if (date < todayStr()) {
      return res.status(400).json({ error: 'Choose a date from today onward.' });
    }

    const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(doctorId);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found.' });

    const dayName = DAY_NAMES[new Date(`${date}T00:00:00`).getDay()];
    const availableDays = JSON.parse(doctor.days);
    if (!availableDays.includes(dayName)) {
      return res.status(400).json({
        error: `Dr. ${doctor.name} isn't available on ${dayName}s. Available: ${availableDays.join(', ')}.`,
      });
    }

    const id = genId('APT');
    db.prepare(`
      INSERT INTO appointments (id, patient_id, doctor_id, date, time, reason, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 'confirmed', ?)
    `).run(id, req.auth.id, doctorId, date, time, reason || '', new Date().toISOString());

    const row = db.prepare(`
      SELECT a.*, d.name AS doctor_name, d.specialization AS specialization,
             (SELECT COUNT(*) FROM prescriptions p WHERE p.appointment_id = a.id) AS has_prescription
      FROM appointments a JOIN doctors d ON d.id = a.doctor_id
      WHERE a.id = ?
    `).get(id);

    res.status(201).json(appointmentWithDoctor(row));
  });

  router.get('/mine', requireAuth, requireRole('patient'), (req, res) => {
    const rows = db.prepare(`
      SELECT a.*, d.name AS doctor_name, d.specialization AS specialization,
             (SELECT COUNT(*) FROM prescriptions p WHERE p.appointment_id = a.id) AS has_prescription
      FROM appointments a JOIN doctors d ON d.id = a.doctor_id
      WHERE a.patient_id = ?
      ORDER BY a.date, a.time
    `).all(req.auth.id);

    res.json(rows.map(appointmentWithDoctor));
  });

  router.patch('/:id/cancel', requireAuth, requireRole('patient'), (req, res) => {
    const appointment = db.prepare('SELECT * FROM appointments WHERE id = ? AND patient_id = ?').get(req.params.id, req.auth.id);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found.' });

    db.prepare("UPDATE appointments SET status = 'cancelled' WHERE id = ?").run(appointment.id);
    res.json({ ok: true });
  });

  // ---- Doctor: list own appointments across patients ----

  router.get('/doctor/mine', requireAuth, requireRole('doctor'), (req, res) => {
    const rows = db.prepare(`
      SELECT a.*, p.name AS patient_name, p.email AS patient_email,
             (SELECT COUNT(*) FROM prescriptions pr WHERE pr.appointment_id = a.id) AS has_prescription
      FROM appointments a JOIN patients p ON p.id = a.patient_id
      WHERE a.doctor_id = ?
      ORDER BY a.date DESC, a.time
    `).all(req.auth.id);

    res.json(
      rows.map((row) => ({
        id: row.id,
        date: row.date,
        time: row.time,
        reason: row.reason,
        status: displayStatus(row),
        patientId: row.patient_id,
        patientName: row.patient_name,
        patientEmail: row.patient_email,
        hasPrescription: !!row.has_prescription,
      }))
    );
  });

  return router;
}

module.exports = createAppointmentsRouter;
