import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, FileText, ShieldCheck, Users, Stethoscope, Clock } from 'lucide-react';
import PulseLine from '../components/PulseLine';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const features = [
  {
    icon: CalendarCheck,
    title: 'Book in under a minute',
    text: 'Pick a doctor, a date, and a time that works — no phone calls, no waiting on hold.',
  },
  {
    icon: FileText,
    title: 'Real prescriptions, from real doctors',
    text: 'Every diagnosis, medicine, and dosage is written by the doctor you saw, not a placeholder.',
  },
  {
    icon: Users,
    title: 'Meet your doctor first',
    text: 'Browse specializations and experience before you book, so you know who you\'re seeing.',
  },
  {
    icon: ShieldCheck,
    title: 'Backed by a real account',
    text: 'Your account lives on a server with a real database, not just in this browser tab.',
  },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [previewDoctors, setPreviewDoctors] = useState([]);

  useEffect(() => {
    api
      .getDoctors()
      .then((docs) => setPreviewDoctors(docs.slice(0, 3)))
      .catch(() => setPreviewDoctors([]));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-chart-paper border-b" style={{ borderColor: 'var(--color-line)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10 sm:pt-20 sm:pb-14">
          <p className="chart-label mb-4">PATIENT ACCESS · MEDIQUICK</p>
          <h1 className="text-4xl sm:text-5xl font-bold max-w-2xl leading-[1.08]" style={{ color: 'var(--color-ink)' }}>
            Your care, on your schedule.
          </h1>
          <p className="mt-5 text-base sm:text-lg max-w-lg" style={{ color: 'var(--color-ink-soft)' }}>
            Book appointments, track prescriptions, and manage your visits — all from one
            calm, uncluttered portal built around how patients actually use it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {isAuthenticated ? (
              <Link to="/doctors" className="btn-primary">Book an appointment</Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">Create your account</Link>
                <Link to="/login" className="btn-ghost">I already have one</Link>
              </>
            )}
          </div>

          <PulseLine className="mt-14" height={70} />
          <div className="flex items-center justify-between text-xs chart-label -mt-1">
            <span>RESTING</span>
            <span>72 BPM · SIGNAL NORMAL</span>
            <span>ACTIVE</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <p className="chart-label mb-3">WHAT YOU GET</p>
        <h2 className="text-2xl sm:text-3xl font-bold mb-10 max-w-xl" style={{ color: 'var(--color-ink)' }}>
          Everything a patient needs, nothing they don&apos;t.
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f) => (
            <div key={f.title} className="tab-card p-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--color-primary-soft)' }}>
                <f.icon size={19} style={{ color: 'var(--color-primary)' }} />
              </div>
              <h3 className="font-semibold text-lg mb-1.5" style={{ color: 'var(--color-ink)' }}>{f.title}</h3>
              <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors preview */}
      {previewDoctors.length > 0 && (
        <section className="border-t" style={{ borderColor: 'var(--color-line)' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
            <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
              <div>
                <p className="chart-label mb-3">OUR DOCTORS</p>
                <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--color-ink)' }}>
                  Six specializations, one portal.
                </h2>
              </div>
              <Link to="/doctors" className="text-sm font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
                View all doctors →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {previewDoctors.map((doc) => (
                <div key={doc.id} className="tab-card p-5" style={{ '--tab-color': doc.color }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white" style={{ backgroundColor: doc.color }}>
                      {doc.name.split(' ').map((p) => p[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--color-ink)' }}>Dr. {doc.name}</p>
                      <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>{doc.specialization}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--color-ink-soft)' }}>
                    <span className="flex items-center gap-1"><Stethoscope size={13} /> {doc.experience} yrs</span>
                    <span className="flex items-center gap-1"><Clock size={13} /> {doc.days.length} days/wk</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {!isAuthenticated && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="rounded-2xl px-8 py-12 text-center" style={{ backgroundColor: 'var(--color-primary)' }}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to book your first visit?</h2>
            <p className="text-sm mb-7 max-w-md mx-auto" style={{ color: 'var(--color-primary-soft)' }}>
              Registration takes about a minute — no paperwork, no waiting room.
            </p>
            <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-white font-semibold rounded-[10px] px-6 py-3 text-sm" style={{ color: 'var(--color-primary-dark)' }}>
              Create your account
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
