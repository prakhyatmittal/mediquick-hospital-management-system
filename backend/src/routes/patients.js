const express = require('express');
const bcrypt = require('bcryptjs');
const { requireAuth, requireRole } = require('../middleware/auth');
const { patientPublic } = require('./auth');

function createPatientsRouter(db) {
  const router = express.Router();

  router.patch('/me', requireAuth, requireRole('patient'), (req, res) => {
    const { name, phone, dob, gender, bloodGroup, address, emergencyContact } = req.body || {};
    const current = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.auth.id);
    if (!current) return res.status(404).json({ error: 'Account not found.' });

    db.prepare(`
      UPDATE patients SET
        name = ?, phone = ?, dob = ?, gender = ?, blood_group = ?, address = ?, emergency_contact = ?
      WHERE id = ?
    `).run(
      name ?? current.name,
      phone ?? current.phone,
      dob ?? current.dob,
      gender ?? current.gender,
      bloodGroup ?? current.blood_group,
      address ?? current.address,
      emergencyContact ?? current.emergency_contact,
      req.auth.id
    );

    const updated = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.auth.id);
    res.json(patientPublic(updated));
  });

  router.post('/change-password', requireAuth, requireRole('patient'), (req, res) => {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'Current password and a new password of at least 6 characters are required.' });
    }

    const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.auth.id);
    if (!bcrypt.compareSync(currentPassword, patient.password_hash)) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    const passwordHash = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE patients SET password_hash = ? WHERE id = ?').run(passwordHash, req.auth.id);
    res.json({ ok: true });
  });

  return router;
}

module.exports = createPatientsRouter;
