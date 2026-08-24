const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { signToken, requireAuth } = require('../middleware/auth');

function genId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`.toUpperCase();
}

function patientPublic(p) {
  return {
    id: p.id,
    name: p.name,
    email: p.email,
    phone: p.phone,
    dob: p.dob,
    gender: p.gender,
    bloodGroup: p.blood_group,
    address: p.address,
    emergencyContact: p.emergency_contact,
  };
}

function doctorPublic(d) {
  return {
    id: d.id,
    name: d.name,
    email: d.email,
    specialization: d.specialization,
    experience: d.experience,
    rating: d.rating,
    color: d.color,
    days: JSON.parse(d.days),
    bio: d.bio,
  };
}

function createAuthRouter(db) {
  const router = express.Router();

  // ---- Patient auth ----

  router.post('/register', (req, res) => {
    const { name, email, phone, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existing = db.prepare('SELECT id FROM patients WHERE email = ?').get(email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const id = genId('PT');
    const passwordHash = bcrypt.hashSync(password, 10);
    db.prepare(`
      INSERT INTO patients (id, name, email, password_hash, phone, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, name, email.toLowerCase(), passwordHash, phone || '', new Date().toISOString());

    const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(id);
    const token = signToken({ id: patient.id, role: 'patient' });
    res.status(201).json({ token, user: patientPublic(patient) });
  });

  router.post('/login', (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

    const patient = db.prepare('SELECT * FROM patients WHERE email = ?').get(email.toLowerCase());
    if (!patient || !bcrypt.compareSync(password, patient.password_hash)) {
      return res.status(401).json({ error: 'Incorrect email or password.' });
    }

    const token = signToken({ id: patient.id, role: 'patient' });
    res.json({ token, user: patientPublic(patient) });
  });

  router.post('/reset-password', (req, res) => {
    const { email, newPassword } = req.body || {};
    if (!email || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'Email and a new password of at least 6 characters are required.' });
    }
    const patient = db.prepare('SELECT * FROM patients WHERE email = ?').get(email.toLowerCase());
    if (!patient) return res.status(404).json({ error: 'No account found with this email.' });

    const passwordHash = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE patients SET password_hash = ? WHERE id = ?').run(passwordHash, patient.id);
    res.json({ ok: true });
  });

  router.get('/me', requireAuth, (req, res) => {
    if (req.auth.role === 'patient') {
      const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.auth.id);
      if (!patient) return res.status(404).json({ error: 'Account not found.' });
      return res.json({ role: 'patient', user: patientPublic(patient) });
    }
    const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.auth.id);
    if (!doctor) return res.status(404).json({ error: 'Account not found.' });
    return res.json({ role: 'doctor', user: doctorPublic(doctor) });
  });

  // ---- Doctor auth ----

  router.post('/doctor/login', (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

    const doctor = db.prepare('SELECT * FROM doctors WHERE email = ?').get(email.toLowerCase());
    if (!doctor || !bcrypt.compareSync(password, doctor.password_hash)) {
      return res.status(401).json({ error: 'Incorrect email or password.' });
    }

    const token = signToken({ id: doctor.id, role: 'doctor' });
    res.json({ token, user: doctorPublic(doctor) });
  });

  return router;
}

module.exports = { createAuthRouter, patientPublic, doctorPublic, genId };
