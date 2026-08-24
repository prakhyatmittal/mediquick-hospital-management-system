import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { PageHeader, EmptyState } from '../../components/UI';
import { FileText } from 'lucide-react';

function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

export default function ViewPrescription() {
  const { id } = useParams();
  const { notify } = useToast();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getPrescriptionForAppointment(id)
      .then(setPrescription)
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader eyebrow="PRESCRIPTION" title="Prescription details" />

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading…</p>
      ) : !prescription ? (
        <EmptyState icon={FileText} title="Prescription not found" />
      ) : (
        <div className="tab-card p-6 sm:p-8" style={{ '--tab-color': 'var(--color-amber)' }}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <p className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>{prescription.patientName}</p>
              <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>Seen by Dr. {prescription.doctorName} · {prescription.specialization}</p>
            </div>
            <span className="chart-label">{formatDate(prescription.date)}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4 pb-4 border-b" style={{ borderColor: 'var(--color-line)' }}>
            <p><span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Diagnosis: </span><span style={{ color: 'var(--color-ink-soft)' }}>{prescription.diagnosis}</span></p>
            {prescription.symptoms && <p><span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Symptoms: </span><span style={{ color: 'var(--color-ink-soft)' }}>{prescription.symptoms}</span></p>}
          </div>

          <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>Medicines</h4>
          <div className="flex flex-col gap-2 mb-2">
            {prescription.medicines.map((med, i) => (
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

          {prescription.notes && (
            <p className="text-sm mt-3" style={{ color: 'var(--color-ink-soft)' }}>
              <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>Notes: </span>{prescription.notes}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
