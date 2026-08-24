import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, FileText, Stethoscope, ArrowRight, Clock, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import { PageHeader, StatCard, StatusBadge, EmptyState } from '../components/UI';

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

export default function Dashboard() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getMyAppointments(), api.getMyPrescriptions()])
      .then(([apts, rx]) => {
        setAppointments(apts);
        setPrescriptions(rx);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = appointments.filter((a) => a.date >= today && a.status !== 'cancelled');
  const nextAppointment = upcoming[0];

  const firstName = user.name.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader
        eyebrow="PATIENT DASHBOARD"
        title={`${greeting}, ${firstName}.`}
        description="Here's what's happening with your care."
        action={
          <Link to="/doctors" className="btn-primary">
            <CalendarCheck size={16} /> Book appointment
          </Link>
        }
      />

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading your dashboard…</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <StatCard icon={CalendarCheck} label="Upcoming visits" value={upcoming.length} tint="var(--color-primary)" />
            <StatCard icon={FileText} label="Prescriptions on file" value={prescriptions.length} tint="var(--color-accent)" />
            <StatCard icon={Stethoscope} label="Total visits booked" value={appointments.length} tint="var(--color-amber)" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>Next appointment</h2>
                <Link to="/appointments" className="text-sm font-semibold flex items-center gap-1" style={{ color: 'var(--color-primary-dark)' }}>
                  View all <ArrowRight size={14} />
                </Link>
              </div>

              {nextAppointment ? (
                <div className="tab-card p-6" style={{ '--tab-color': 'var(--color-primary)' }}>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>Dr. {nextAppointment.doctorName}</p>
                      <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>{nextAppointment.specialization}</p>
                    </div>
                    <StatusBadge status={nextAppointment.status} />
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: 'var(--color-ink-soft)' }}>
                    <span className="flex items-center gap-1.5"><CalendarCheck size={15} /> {formatDate(nextAppointment.date)}</span>
                    <span className="flex items-center gap-1.5"><Clock size={15} /> {nextAppointment.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={15} /> MediQuick, Main Campus</span>
                  </div>
                  {nextAppointment.reason && (
                    <p className="text-sm mt-4 pt-4 border-t" style={{ borderColor: 'var(--color-line)', color: 'var(--color-ink-soft)' }}>
                      <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Reason for visit: </span>
                      {nextAppointment.reason}
                    </p>
                  )}
                </div>
              ) : (
                <EmptyState
                  icon={CalendarCheck}
                  title="No upcoming appointments"
                  message="When you book a visit, it'll show up here with all the details you need."
                  action={<Link to="/doctors" className="btn-primary">Find a doctor</Link>}
                />
              )}
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-4" style={{ color: 'var(--color-ink)' }}>Quick actions</h2>
              <div className="flex flex-col gap-3">
                <Link to="/doctors" className="tab-card p-4 flex items-center gap-3 hover:shadow-sm transition-shadow" style={{ '--tab-color': 'var(--color-primary)' }}>
                  <Stethoscope size={18} style={{ color: 'var(--color-primary)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>Browse doctors</span>
                </Link>
                <Link to="/appointments" className="tab-card p-4 flex items-center gap-3 hover:shadow-sm transition-shadow" style={{ '--tab-color': 'var(--color-accent)' }}>
                  <CalendarCheck size={18} style={{ color: 'var(--color-accent)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>Manage appointments</span>
                </Link>
                <Link to="/prescriptions" className="tab-card p-4 flex items-center gap-3 hover:shadow-sm transition-shadow" style={{ '--tab-color': 'var(--color-amber)' }}>
                  <FileText size={18} style={{ color: 'var(--color-amber)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>View prescriptions</span>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
