import { useState } from 'react';
import { ChevronDown, Phone, Mail, Clock } from 'lucide-react';
import { PageHeader } from '../components/UI';

const faqs = [
  { q: 'How can I book an appointment?', a: 'Go to the "Doctors" tab, choose a doctor, and click "Book". Pick a date and time and confirm.' },
  { q: 'How do I view my prescriptions?', a: 'Open the "Prescriptions" tab from the navigation menu once you\'re logged in.' },
  { q: 'Can I cancel or change an appointment?', a: 'Yes — open "Appointments", find the visit under the Upcoming tab, and use the cancel action.' },
  { q: 'Can I update my profile details?', a: 'Yes, open "My Profile" from the account menu to update your details or change your password.' },
  { q: 'I forgot my password — what do I do?', a: 'Use "Forgot password?" on the login page to reset it.' },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b py-3.5" style={{ borderColor: 'var(--color-line)' }}>
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center justify-between text-left gap-3">
        <span className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>{q}</span>
        <ChevronDown size={16} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} style={{ color: 'var(--color-ink-soft)' }} />
      </button>
      {open && <p className="text-sm mt-2 pr-6" style={{ color: 'var(--color-ink-soft)' }}>{a}</p>}
    </div>
  );
}

export default function Support() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <PageHeader eyebrow="SUPPORT" title="How can we help?" description="Check the FAQs below, or reach out directly." />

      <div className="tab-card p-6 sm:p-8 mb-6">
        {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="tab-card p-4 flex items-center gap-3">
          <Phone size={17} style={{ color: 'var(--color-primary)' }} />
          <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>+91 12345 67890</span>
        </div>
        <div className="tab-card p-4 flex items-center gap-3">
          <Mail size={17} style={{ color: 'var(--color-primary)' }} />
          <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>help@mediquick.example</span>
        </div>
        <div className="tab-card p-4 flex items-center gap-3">
          <Clock size={17} style={{ color: 'var(--color-primary)' }} />
          <span className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>Mon–Sun, 8am–10pm</span>
        </div>
      </div>
    </div>
  );
}
