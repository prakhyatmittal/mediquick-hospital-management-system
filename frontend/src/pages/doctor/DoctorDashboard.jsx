import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, FileText, PenLine } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { PageHeader, StatusBadge, EmptyState } from '../../components/UI';

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

const TABS = ['Upcoming', 'Completed', 'Cancelled'];

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('Upcoming');

  useEffect(() => {
    api
      .getDoctorAppointments()
      .then(setAppointments)
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = appointments.filter((a) => {
    if (tab === 'Cancelled') return a.status === 'cancelled';
    if (tab === 'Completed') return a.status === 'completed';
    return a.status === 'confirmed' || a.status === 'pending';
  });

  const pendingWriteCount = appointments.filter((a) => a.status === 'completed' && !a.hasPrescription).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader
        eyebrow="DOCTOR PORTAL"
        title={`Welcome, Dr. ${user.name.split(' ')[0]}.`}
        description={
          pendingWriteCount > 0
            ? `${pendingWriteCount} completed visit${pendingWriteCount > 1 ? 's' : ''} still need${pendingWriteCount === 1 ? 's' : ''} a prescription written.`
            : "You're all caught up on prescriptions."
        }
      />

      <div className="flex gap-1 mb-6 border-b" style={{ borderColor: 'var(--color-line)' }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors"
            style={{
              borderColor: tab === t ? 'var(--color-amber)' : 'transparent',
              color: tab === t ? 'var(--color-ink)' : 'var(--color-ink-soft)',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading appointments…</p>
      ) : visible.length === 0 ? (
        <EmptyState icon={CalendarCheck} title={`No ${tab.toLowerCase()} appointments`} message="Nothing to show here yet." />
      ) : (
        <div className="flex flex-col gap-4">
          {visible.map((a) => (
            <div key={a.id} className="tab-card p-5" style={{ '--tab-color': 'var(--color-amber)' }}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold" style={{ color: 'var(--color-ink)' }}>{a.patientName}</p>
                  <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>{a.patientEmail}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm mb-3" style={{ color: 'var(--color-ink-soft)' }}>
                <span className="flex items-center gap-1.5"><CalendarCheck size={14} /> {formatDate(a.date)}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {a.time}</span>
              </div>
              {a.reason && (
                <p className="text-sm mb-3" style={{ color: 'var(--color-ink-soft)' }}>
                  <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Reason: </span>{a.reason}
                </p>
              )}

              {tab === 'Completed' && (
                <div className="pt-3 border-t" style={{ borderColor: 'var(--color-line)' }}>
                  {a.hasPrescription ? (
                    <Link to={`/doctor/appointments/${a.id}/prescription`} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
                      <FileText size={13} /> View prescription
                    </Link>
                  ) : (
                    <Link to={`/doctor/appointments/${a.id}/prescribe`} className="btn-accent !py-1.5 !px-3 text-xs inline-flex">
                      <PenLine size={13} /> Write prescription
                    </Link>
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
