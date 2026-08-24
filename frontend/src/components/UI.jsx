const STATUS_STYLES = {
  confirmed: { bg: 'var(--color-primary-soft)', fg: 'var(--color-primary-dark)' },
  pending: { bg: 'var(--color-amber-soft)', fg: 'var(--color-amber)' },
  cancelled: { bg: 'var(--color-red-soft)', fg: 'var(--color-red)' },
  completed: { bg: '#EAEAF7', fg: '#4B4B8F' },
};

export function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.pending;
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize"
      style={{ backgroundColor: s.bg, color: s.fg }}
    >
      {status}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 border border-dashed rounded-2xl" style={{ borderColor: 'var(--color-line-strong)' }}>
      {Icon && (
        <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--color-primary-soft)' }}>
          <Icon size={22} style={{ color: 'var(--color-primary)' }} />
        </div>
      )}
      <h3 className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>{title}</h3>
      {message && <p className="text-sm mt-1.5 max-w-sm" style={{ color: 'var(--color-ink-soft)' }}>{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, tint = 'var(--color-primary)' }) {
  return (
    <div className="tab-card p-4 flex items-center gap-4" style={{ '--tab-color': tint }}>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'color-mix(in srgb, ' + tint + ' 14%, white)' }}>
        <Icon size={19} style={{ color: tint }} />
      </div>
      <div>
        <p className="text-2xl font-bold leading-none" style={{ color: 'var(--color-ink)' }}>{value}</p>
        <p className="chart-label mt-1.5">{label}</p>
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        {eyebrow && <p className="chart-label mb-2">{eyebrow}</p>}
        <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--color-ink)' }}>{title}</h1>
        {description && <p className="mt-1.5 text-sm max-w-xl" style={{ color: 'var(--color-ink-soft)' }}>{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Avatar({ name, size = 40 }) {
  const initials = (name || '?')
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <div
      className="rounded-full flex items-center justify-center font-semibold shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        backgroundColor: 'var(--color-primary)',
        color: 'white',
      }}
    >
      {initials}
    </div>
  );
}
