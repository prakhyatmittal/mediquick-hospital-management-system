import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, Stethoscope } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function DoctorLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { loginDoctor } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.email.trim()) next.email = 'Email is required.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await loginDoctor(form);
      notify('Welcome back, Doctor.', 'success');
      navigate('/doctor/dashboard', { replace: true });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-chart-paper flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md">
        <div className="tab-card p-8" style={{ '--tab-color': 'var(--color-amber)' }}>
          <p className="chart-label mb-2 flex items-center gap-1.5"><Stethoscope size={13} /> DOCTOR ACCESS</p>
          <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-ink)' }}>Doctor log in</h1>
          <p className="text-sm mb-7" style={{ color: 'var(--color-ink-soft)' }}>
            For clinicians managing appointments and prescriptions.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-4">
              <label className="field-label" htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={`input-field ${errors.email ? 'input-error' : ''}`}
                placeholder="you@mediquick.example"
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="mb-2">
              <label className="field-label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  className={`input-field pr-10 ${errors.password ? 'input-error' : ''}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-ink-soft)' }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <p className="field-error">{errors.password}</p>}
            </div>

            <p className="text-xs mb-6 mt-3" style={{ color: 'var(--color-ink-soft)' }}>
              Demo credentials: any seeded doctor email (see README) with password <code>doctor123</code>.
            </p>

            <button type="submit" disabled={submitting} className="btn-accent w-full">
              <LogIn size={16} /> {submitting ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--color-ink-soft)' }}>
            Not a doctor?{' '}
            <Link to="/login" className="font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
              Go to patient log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
