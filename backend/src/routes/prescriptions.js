const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');
const { genId } = require('./auth');

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function serialize(row) {
  return {
    id: row.id,
    appointmentId: row.appointment_id,
    date: row.date,
    doctorName: row.doctor_name,
    specialization: row.specialization,
    patientName: row.patient_name,
    diagnosis: row.diagnosis,
    symptoms: row.symptoms,
    medicines: JSON.parse(row.medicines),
    notes: row.notes,
  };
}

function createPrescriptionsRouter(db) {
  const router = express.Router();

  // Patient: view own prescriptions, most recent first.
  router.get('/mine', requireAuth, requireRole('patient'), (req, res) => {
    const rows = db.prepare(`
      SELECT pr.*, a.date AS date, d.name AS doctor_name, d.specialization AS specialization, p.name AS patient_name
      FROM prescriptions pr
      JOIN appointments a ON a.id = pr.appointment_id
      JOIN doctors d ON d.id = pr.doctor_id
      JOIN patients p ON p.id = pr.patient_id
      WHERE pr.patient_id = ?
      ORDER BY a.date DESC
    `).all(req.auth.id);

    res.json(rows.map(serialize));
  });

  // Doctor: write a real prescription for one of their own completed, non-cancelled appointments.
  router.post('/', requireAuth, requireRole('doctor'), (req, res) => {
    const { appointmentId, diagnosis, symptoms, medicines, notes } = req.body || {};
    if (!appointmentId || !diagnosis || !Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({ error: 'Appointment, diagnosis, and at least one medicine are required.' });
    }

    const appointment = db.prepare('SELECT * FROM appointments WHERE id = ? AND doctor_id = ?').get(appointmentId, req.auth.id);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found.' });
    if (appointment.status === 'cancelled') return res.status(400).json({ error: 'Cannot write a prescription for a cancelled appointment.' });
    if (appointment.date >= todayStr()) return res.status(400).json({ error: 'The appointment date has not passed yet.' });

    const already = db.prepare('SELECT id FROM prescriptions WHERE appointment_id = ?').get(appointmentId);
    if (already) return res.status(409).json({ error: 'A prescription already exists for this appointment.' });

    const id = genId('RX');
    db.prepare(`
      INSERT INTO prescriptions (id, appointment_id, patient_id, doctor_id, diagnosis, symptoms, medicines, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      appointmentId,
      appointment.patient_id,
      req.auth.id,
      diagnosis,
      symptoms || '',
      JSON.stringify(medicines),
      notes || '',
      new Date().toISOString()
    );

    const row = db.prepare(`
      SELECT pr.*, a.date AS date, d.name AS doctor_name, d.specialization AS specialization, p.name AS patient_name
      FROM prescriptions pr
      JOIN appointments a ON a.id = pr.appointment_id
      JOIN doctors d ON d.id = pr.doctor_id
      JOIN patients p ON p.id = pr.patient_id
      WHERE pr.id = ?
    `).get(id);

    res.status(201).json(serialize(row));
  });

  // View a prescription for a given appointment (doctor who wrote it, or the patient it's for).
  router.get('/appointment/:appointmentId', requireAuth, (req, res) => {
    const row = db.prepare(`
      SELECT pr.*, a.date AS date, d.name AS doctor_name, d.specialization AS specialization, p.name AS patient_name
      FROM prescriptions pr
      JOIN appointments a ON a.id = pr.appointment_id
      JOIN doctors d ON d.id = pr.doctor_id
      JOIN patients p ON p.id = pr.patient_id
      WHERE pr.appointment_id = ?
    `).get(req.params.appointmentId);

    if (!row) return res.status(404).json({ error: 'No prescription found for this appointment.' });

    const isOwnerPatient = req.auth.role === 'patient' && row.patient_id === req.auth.id;
    const isOwnerDoctor = req.auth.role === 'doctor' && row.doctor_id === req.auth.id;
    if (!isOwnerPatient && !isOwnerDoctor) return res.status(403).json({ error: 'Not authorized to view this prescription.' });

    res.json(serialize(row));
  });

  return router;
}

module.exports = createPrescriptionsRouter;
