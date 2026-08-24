import { Link } from 'react-router-dom';
import PulseLine from '../components/PulseLine';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-chart-paper flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-sm">
        <p className="chart-label mb-3">SIGNAL LOST</p>
        <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--color-ink)' }}>Page not found</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--color-ink-soft)' }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <PulseLine className="mb-8" height={40} color="var(--color-red)" />
        <Link to="/" className="btn-primary">Back to home</Link>
      </div>
    </div>
  );
}
