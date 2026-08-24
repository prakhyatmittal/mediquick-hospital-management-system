import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, MapPin, X, CalendarPlus } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import { PageHeader, StatusBadge, EmptyState } from '../components/UI';

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

const TABS = ['Upcoming', 'Past', 'Cancelled'];

export default function Appointments() {
  const { notify } = useToast();
  const [tab, setTab] = useState('Upcoming');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const loadAppointments = () => {
    setLoading(true);
    api
      .getMyAppointments()
      .then(setAppointments)
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(loadAppointments, []); // eslint-disable-line react-hooks/exhaustive-deps

  const today = new Date().toISOString().slice(0, 10);
  const visible = appointments.filter((a) => {
    if (tab === 'Cancelled') return a.status === 'cancelled';
    if (tab === 'Past') return a.status !== 'cancelled' && a.date < today;
    return a.status !== 'cancelled' && a.date >= today;
  });

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      await api.cancelAppointment(id);
      notify('Appointment cancelled.', 'info');
      setConfirmId(null);
      loadAppointments();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader
        eyebrow="MY APPOINTMENTS"
        title="Appointments"
        action={
          <Link to="/doctors" className="btn-primary">
            <CalendarPlus size={16} /> Book new
          </Link>
        }
      />

      <div className="flex gap-1 mb-6 border-b" style={{ borderColor: 'var(--color-line)' }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors"
            style={{
              borderColor: tab === t ? 'var(--color-primary)' : 'transparent',
              color: tab === t ? 'var(--color-primary-dark)' : 'var(--color-ink-soft)',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading appointments…</p>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={CalendarCheck}
          title={`No ${tab.toLowerCase()} appointments`}
          message={tab === 'Upcoming' ? 'Book a visit and it will show up here.' : "There's nothing to show in this tab yet."}
          action={tab === 'Upcoming' ? <Link to="/doctors" className="btn-primary">Find a doctor</Link> : null}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {visible.map((a) => (
            <div key={a.id} className="tab-card p-5" style={{ '--tab-color': a.status === 'cancelled' ? 'var(--color-red)' : 'var(--color-primary)' }}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold" style={{ color: 'var(--color-ink)' }}>Dr. {a.doctorName}</p>
                  <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>{a.specialization}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm mb-3" style={{ color: 'var(--color-ink-soft)' }}>
                <span className="flex items-center gap-1.5"><CalendarCheck size={14} /> {formatDate(a.date)}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {a.time}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} /> Main Campus</span>
              </div>
              {a.reason && (
                <p className="text-sm mb-3" style={{ color: 'var(--color-ink-soft)' }}>
                  <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Reason: </span>{a.reason}
                </p>
              )}
              {a.status === 'completed' && (
                <p className="text-xs mb-3" style={{ color: a.hasPrescription ? 'var(--color-primary-dark)' : 'var(--color-ink-soft)' }}>
                  {a.hasPrescription ? '✓ Prescription available' : 'Prescription pending from your doctor'}
                </p>
              )}

              {tab === 'Upcoming' && (
                <div className="pt-3 border-t" style={{ borderColor: 'var(--color-line)' }}>
                  {confirmId === a.id ? (
                    <div className="flex items-center gap-3">
                      <span className="text-sm" style={{ color: 'var(--color-red)' }}>Cancel this appointment?</span>
                      <button onClick={() => handleCancel(a.id)} disabled={cancellingId === a.id} className="btn-accent !py-1.5 !px-3 text-xs">
                        {cancellingId === a.id ? 'Cancelling…' : 'Yes, cancel'}
                      </button>
                      <button onClick={() => setConfirmId(null)} className="btn-ghost !py-1.5 !px-3 text-xs">Keep it</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmId(a.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: 'var(--color-red)' }}
                    >
                      <X size={13} /> Cancel appointment
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
