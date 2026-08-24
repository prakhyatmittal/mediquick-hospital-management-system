import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, Save } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { PageHeader } from '../../components/UI';

const emptyMedicine = { name: '', dosage: '', frequency: '', duration: '', instructions: '' };

export default function WritePrescription() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [diagnosis, setDiagnosis] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [notes, setNotes] = useState('');
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateMedicine = (idx, field, value) => {
    setMedicines((meds) => meds.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  };

  const addMedicine = () => setMedicines((meds) => [...meds, { ...emptyMedicine }]);
  const removeMedicine = (idx) => setMedicines((meds) => meds.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!diagnosis.trim()) {
      setError('Diagnosis is required.');
      return;
    }
    const cleanedMedicines = medicines
      .map((m) => ({ ...m, name: m.name.trim() }))
      .filter((m) => m.name);
    if (cleanedMedicines.length === 0) {
      setError('Add at least one medicine.');
      return;
    }

    setSubmitting(true);
    try {
      await api.writePrescription({
        appointmentId: id,
        diagnosis: diagnosis.trim(),
        symptoms: symptoms.trim(),
        medicines: cleanedMedicines,
        notes: notes.trim(),
      });
      notify('Prescription saved.', 'success');
      navigate('/doctor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader eyebrow="WRITE PRESCRIPTION" title="New prescription" />

      <form onSubmit={handleSubmit} className="tab-card p-6 sm:p-8" style={{ '--tab-color': 'var(--color-amber)' }}>
        <div className="mb-5">
          <label className="field-label" htmlFor="diagnosis">Diagnosis</label>
          <input id="diagnosis" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} className="input-field" placeholder="e.g. Seasonal allergic rhinitis" />
        </div>

        <div className="mb-6">
          <label className="field-label" htmlFor="symptoms">Symptoms <span className="font-normal">(optional)</span></label>
          <input id="symptoms" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} className="input-field" placeholder="e.g. Nasal congestion, sneezing" />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>Medicines</h3>
          <button type="button" onClick={addMedicine} className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--color-primary-dark)' }}>
            <Plus size={14} /> Add medicine
          </button>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          {medicines.map((med, idx) => (
            <div key={idx} className="rounded-lg p-4 border" style={{ borderColor: 'var(--color-line)' }}>
              <div className="flex items-center justify-between mb-3">
                <span className="chart-label">MEDICINE {idx + 1}</span>
                {medicines.length > 1 && (
                  <button type="button" onClick={() => removeMedicine(idx)} aria-label="Remove medicine" style={{ color: 'var(--color-red)' }}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mb-3">
                <input value={med.name} onChange={(e) => updateMedicine(idx, 'name', e.target.value)} className="input-field" placeholder="Medicine name" />
                <input value={med.dosage} onChange={(e) => updateMedicine(idx, 'dosage', e.target.value)} className="input-field" placeholder="Dosage (e.g. 500mg)" />
                <input value={med.frequency} onChange={(e) => updateMedicine(idx, 'frequency', e.target.value)} className="input-field" placeholder="Frequency (e.g. Twice daily)" />
                <input value={med.duration} onChange={(e) => updateMedicine(idx, 'duration', e.target.value)} className="input-field" placeholder="Duration (e.g. 5 days)" />
              </div>
              <input value={med.instructions} onChange={(e) => updateMedicine(idx, 'instructions', e.target.value)} className="input-field" placeholder="Instructions (e.g. Take with food)" />
            </div>
          ))}
        </div>

        <div className="mb-6">
          <label className="field-label" htmlFor="notes">Notes for patient <span className="font-normal">(optional)</span></label>
          <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="input-field resize-none" placeholder="Follow-up instructions, precautions, etc." />
        </div>

        {error && <p className="field-error mb-4">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-accent w-full">
          <Save size={16} /> {submitting ? 'Saving…' : 'Save prescription'}
        </button>
      </form>
    </div>
  );
}
