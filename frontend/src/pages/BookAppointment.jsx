import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { api } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { PageHeader } from '../components/UI';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function BookAppointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [form, setForm] = useState({
    doctorId: location.state?.doctorId || '',
    date: '',
    time: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .getDoctors()
      .then(setDoctors)
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoadingDoctors(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedDoctor = doctors.find((d) => d.id === form.doctorId);

  const minDate = useMemo(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    return t.toISOString().slice(0, 10);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.doctorId) next.doctorId = 'Choose a doctor.';
    if (!form.date) next.date = 'Choose a date.';
    else if (form.date < minDate) next.date = 'Choose a date starting tomorrow.';
    else if (selectedDoctor) {
      const dayName = DAY_NAMES[new Date(`${form.date}T00:00:00`).getDay()];
      if (!selectedDoctor.days.includes(dayName)) {
        next.date = `Dr. ${selectedDoctor.name} isn't available on ${dayName}s. Available: ${selectedDoctor.days.join(', ')}.`;
      }
    }
    if (!form.time) next.time = 'Choose a time.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.bookAppointment({
        doctorId: form.doctorId,
        date: form.date,
        time: form.time,
        reason: form.reason.trim(),
      });
      notify(`Appointment booked with Dr. ${selectedDoctor.name}.`, 'success');
      navigate('/appointments');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader eyebrow="NEW APPOINTMENT" title="Book an appointment" />

      <form onSubmit={handleSubmit} noValidate className="tab-card p-6 sm:p-8">
        <div className="mb-5">
          <label className="field-label" htmlFor="doctorId">Doctor</label>
          <select
            id="doctorId"
            name="doctorId"
            value={form.doctorId}
            onChange={handleChange}
            className={`input-field ${errors.doctorId ? 'input-error' : ''}`}
            disabled={loadingDoctors}
          >
            <option value="">{loadingDoctors ? 'Loading doctors…' : '-- Choose a doctor --'}</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                Dr. {d.name} — {d.specialization}
              </option>
            ))}
          </select>
          {errors.doctorId && <p className="field-error">{errors.doctorId}</p>}
          {selectedDoctor && (
            <p className="text-xs mt-1.5" style={{ color: 'var(--color-ink-soft)' }}>
              Available {selectedDoctor.days.join(', ')} · {selectedDoctor.experience} years experience
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="field-label" htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              min={minDate}
              value={form.date}
              onChange={handleChange}
              className={`input-field ${errors.date ? 'input-error' : ''}`}
            />
            {errors.date && <p className="field-error">{errors.date}</p>}
          </div>
          <div>
            <label className="field-label" htmlFor="time">Time</label>
            <input
              id="time"
              name="time"
              type="time"
              value={form.time}
              onChange={handleChange}
              className={`input-field ${errors.time ? 'input-error' : ''}`}
            />
            {errors.time && <p className="field-error">{errors.time}</p>}
          </div>
        </div>

        <div className="mb-6">
          <label className="field-label" htmlFor="reason">Reason for visit <span className="font-normal">(optional)</span></label>
          <textarea
            id="reason"
            name="reason"
            rows={3}
            value={form.reason}
            onChange={handleChange}
            className="input-field resize-none"
            placeholder="Briefly describe what you'd like to see the doctor about…"
          />
        </div>

        <button type="submit" disabled={submitting || loadingDoctors} className="btn-primary w-full">
          <CalendarCheck size={16} /> {submitting ? 'Booking…' : 'Confirm booking'}
        </button>
      </form>
    </div>
  );
}
