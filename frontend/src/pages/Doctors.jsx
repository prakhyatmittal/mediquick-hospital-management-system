import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, Stethoscope, Calendar } from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader, EmptyState } from '../components/UI';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [specialization, setSpecialization] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    api
      .getDoctors()
      .then(setDoctors)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const specializations = useMemo(() => [...new Set(doctors.map((d) => d.specialization))], [doctors]);

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchesQuery = `${d.name} ${d.specialization}`.toLowerCase().includes(query.toLowerCase());
      const matchesSpec = specialization === 'All' || d.specialization === specialization;
      return matchesQuery && matchesSpec;
    });
  }, [doctors, query, specialization]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader
        eyebrow="DOCTOR DIRECTORY"
        title="Find your doctor"
        description="Browse by specialization, or search by name."
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-ink-soft)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by doctor name or specialization…"
            className="input-field pl-9"
          />
        </div>
        <select value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="input-field sm:w-56">
          <option value="All">All specializations</option>
          {specializations.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>Loading doctors…</p>
      ) : error ? (
        <EmptyState icon={Search} title="Couldn't load doctors" message={error} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Search} title="No doctors match your search" message="Try a different name or specialization." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((doc) => (
            <div key={doc.id} className="tab-card p-5 flex flex-col" style={{ '--tab-color': doc.color }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white text-lg shrink-0" style={{ backgroundColor: doc.color }}>
                  {doc.name.split(' ').map((p) => p[0]).join('')}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold" style={{ color: 'var(--color-ink)' }}>Dr. {doc.name}</p>
                  <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>{doc.specialization}</p>
                </div>
              </div>

              <p className="text-sm mb-4 flex-1" style={{ color: 'var(--color-ink-soft)' }}>{doc.bio}</p>

              <div className="flex items-center gap-4 text-xs mb-4 pb-4 border-b" style={{ borderColor: 'var(--color-line)', color: 'var(--color-ink-soft)' }}>
                <span className="flex items-center gap-1"><Stethoscope size={13} /> {doc.experience} yrs exp.</span>
                <span className="flex items-center gap-1"><Star size={13} fill="var(--color-amber)" stroke="var(--color-amber)" /> {doc.rating}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>
                  {doc.days.join(' · ')}
                </span>
                <button
                  onClick={() => navigate('/book-appointment', { state: { doctorId: doc.id } })}
                  className="btn-primary !py-2 !px-3.5 text-xs shrink-0"
                >
                  <Calendar size={14} /> Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
