import { ShieldCheck, Clock, HeartPulse } from 'lucide-react';
import PulseLine from '../components/PulseLine';

const points = [
  { icon: Clock, title: 'Book in a minute', text: 'Choose a doctor, date, and time without picking up the phone.' },
  { icon: HeartPulse, title: 'Your full record', text: 'Diagnoses, medicines, and visit notes, kept together and easy to find.' },
  { icon: ShieldCheck, title: 'Stored on your device', text: 'This demo keeps all data in your browser\'s local storage only.' },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <p className="chart-label mb-3">ABOUT</p>
      <h1 className="text-3xl sm:text-4xl font-bold mb-5 max-w-2xl" style={{ color: 'var(--color-ink)' }}>
        A patient portal built around one visit at a time.
      </h1>
      <p className="text-base max-w-2xl mb-10" style={{ color: 'var(--color-ink-soft)' }}>
        MediQuick is a demo patient portal: it lets you register, book appointments with a
        directory of doctors, and keep track of your prescriptions — all in one calm, uncluttered
        interface designed the way a chart is organized, not the way a hospital&apos;s back office is.
      </p>

      <PulseLine className="mb-10" height={50} color="var(--color-primary)" />

      <div className="grid sm:grid-cols-3 gap-5">
        {points.map((p) => (
          <div key={p.title} className="tab-card p-5">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--color-primary-soft)' }}>
              <p.icon size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <h3 className="font-semibold mb-1" style={{ color: 'var(--color-ink)' }}>{p.title}</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
