import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const ICONS = {
  success: CheckCircle2,
  error: AlertTriangle,
  info: Info,
};

const COLORS = {
  success: { bg: 'var(--color-primary-soft)', fg: 'var(--color-primary-dark)', ic: 'var(--color-primary)' },
  error: { bg: 'var(--color-red-soft)', fg: 'var(--color-red)', ic: 'var(--color-red)' },
  info: { bg: 'var(--color-accent-soft)', fg: 'var(--color-accent-dark)', ic: 'var(--color-accent)' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'info', duration = 4000) => {
      const id = ++counter.current;
      setToasts((t) => [...t, { id, message, type }]);
      if (duration) {
        setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[2000] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || Info;
          const c = COLORS[toast.type] || COLORS.info;
          return (
            <div
              key={toast.id}
              role="status"
              className="flex items-start gap-3 rounded-xl border border-black/5 shadow-lg px-4 py-3 animate-[toast-in_0.2s_ease-out]"
              style={{ backgroundColor: c.bg, color: c.fg }}
            >
              <Icon size={18} style={{ color: c.ic, flexShrink: 0, marginTop: 2 }} />
              <p className="text-sm font-medium leading-snug flex-1">{toast.message}</p>
              <button
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
