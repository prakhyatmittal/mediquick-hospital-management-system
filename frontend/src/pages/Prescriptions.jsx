import { useEffect, useMemo, useState } from 'react';
import { FileText, Search } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import { PageHeader, EmptyState } from '../components/UI';

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

export default function Prescriptions() {
  const { notify } = useToast();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api
      .getMyPrescriptions()
      .then(setPrescriptions)
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return prescriptions;
    const q = query.toLowerCase();
    return prescriptions.filter((p) =>
      `${p.doctorName} ${p.diagnosis} ${p.specialization}`.toLowerCase().includes(q)
    );
  }, [prescriptions, query]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader
        eyebrow="MEDICAL RECORDS"
        title="Prescriptions"
        description="Written by your doctor after each visit."
      />

      {prescriptions.length > 0 && (
        <div className="relative mb-6">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-ink-soft)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by doctor or diagnosis…"
            className="input-field pl-9"
          />
        </div>
      )}

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading prescriptions…</p>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={prescriptions.length === 0 ? 'No prescriptions yet' : 'No matches'}
          message={
            prescriptions.length === 0
              ? "Once you've had a visit and your doctor writes it up, it'll appear here."
              : 'Try a different search term.'
          }
        />
      ) : (
        <div className="flex flex-col gap-5">
          {filtered.map((p) => (
            <div key={p.id} className="tab-card p-6" style={{ '--tab-color': 'var(--color-amber)' }}>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <p className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>Dr. {p.doctorName}</p>
                  <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>{p.specialization}</p>
                </div>
                <span className="chart-label">{formatDate(p.date)}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4 pb-4 border-b" style={{ borderColor: 'var(--color-line)' }}>
                <p><span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Diagnosis: </span><span style={{ color: 'var(--color-ink-soft)' }}>{p.diagnosis}</span></p>
                {p.symptoms && <p><span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Symptoms: </span><span style={{ color: 'var(--color-ink-soft)' }}>{p.symptoms}</span></p>}
              </div>

              <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>Medicines</h4>
              <div className="flex flex-col gap-2 mb-2">
                {p.medicines.map((med, i) => (
                  <div key={i} className="rounded-lg px-3.5 py-2.5 text-sm" style={{ backgroundColor: 'var(--color-primary-soft)' }}>
                    <p className="font-semibold" style={{ color: 'var(--color-ink)' }}>
                      {med.name} <span className="font-normal" style={{ color: 'var(--color-ink-soft)' }}>· {med.dosage}</span>
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-ink-soft)' }}>
                      {med.frequency} for {med.duration} — {med.instructions}
                    </p>
                  </div>
                ))}
              </div>

              {p.notes && (
                <p className="text-sm mt-3" style={{ color: 'var(--color-ink-soft)' }}>
                  <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Notes: </span>{p.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
