import { Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t mt-16" style={{ borderColor: 'var(--color-line)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
            <Activity size={14} color="white" />
          </span>
          <span className="font-semibold text-sm" style={{ color: 'var(--color-ink)' }}>MediQuick</span>
        </div>
        <p className="text-xs text-center" style={{ color: 'var(--color-ink-soft)' }}>
          Demo patient portal — data is stored only in your browser. Not for real medical use.
        </p>
        <div className="flex items-center gap-5 text-xs font-medium" style={{ color: 'var(--color-ink-soft)' }}>
          <Link to="/about" className="hover:text-[var(--color-primary-dark)]">About</Link>
          <Link to="/contact" className="hover:text-[var(--color-primary-dark)]">Contact</Link>
          <Link to="/support" className="hover:text-[var(--color-primary-dark)]">Support</Link>
        </div>
      </div>
    </footer>
  );
}
