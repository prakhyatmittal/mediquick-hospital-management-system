const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TOKEN_KEY = 'mq_token';
const ROLE_KEY = 'mq_role';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredRole() {
  return localStorage.getItem(ROLE_KEY);
}

export function setSession(token, role) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ROLE_KEY, role);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  }
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Could not reach the MediQuick server. Is the backend running?');
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // no body
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status}).`);
  }
  return data;
}

// ---- Auth ----
export const api = {
  registerPatient: (payload) => request('/auth/register', { method: 'POST', body: payload, auth: false }),
  loginPatient: (payload) => request('/auth/login', { method: 'POST', body: payload, auth: false }),
  loginDoctor: (payload) => request('/auth/doctor/login', { method: 'POST', body: payload, auth: false }),
  resetPassword: (payload) => request('/auth/reset-password', { method: 'POST', body: payload, auth: false }),
  me: () => request('/auth/me'),

  // Doctors directory
  getDoctors: () => request('/doctors', { auth: false }),

  // Patient profile
  updateProfile: (payload) => request('/patients/me', { method: 'PATCH', body: payload }),
  changePassword: (payload) => request('/patients/change-password', { method: 'POST', body: payload }),

  // Appointments (patient)
  bookAppointment: (payload) => request('/appointments', { method: 'POST', body: payload }),
  getMyAppointments: () => request('/appointments/mine'),
  cancelAppointment: (id) => request(`/appointments/${id}/cancel`, { method: 'PATCH' }),

  // Appointments (doctor)
  getDoctorAppointments: () => request('/appointments/doctor/mine'),

  // Prescriptions
  getMyPrescriptions: () => request('/prescriptions/mine'),
  writePrescription: (payload) => request('/prescriptions', { method: 'POST', body: payload }),
  getPrescriptionForAppointment: (appointmentId) => request(`/prescriptions/appointment/${appointmentId}`),
};
