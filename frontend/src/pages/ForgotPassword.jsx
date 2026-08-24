import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { resetPassword } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setStep(2);
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('Use at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword({ email, newPassword });
      notify('Password reset — you can log in now.', 'success');
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-chart-paper flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md">
        <div className="tab-card p-8">
          <p className="chart-label mb-2">ACCOUNT RECOVERY</p>
          <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-ink)' }}>Reset your password</h1>
          <p className="text-sm mb-7" style={{ color: 'var(--color-ink-soft)' }}>
            {step === 1
              ? 'Enter the email on your account to continue.'
              : 'Demo mode: since there\'s no email server, you can set a new password directly.'}
          </p>

          {step === 1 ? (
            <form onSubmit={handleContinue} noValidate>
              <div className="mb-2">
                <label className="field-label" htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className={`input-field ${error ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                />
                {error && <p className="field-error">{error}</p>}
              </div>
              <button type="submit" className="btn-primary w-full mt-5">
                <KeyRound size={16} /> Continue
              </button>
            </form>
          ) : (
            <form onSubmit={handleReset} noValidate>
              <div className="mb-4">
                <label className="field-label" htmlFor="newPassword">New password</label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
                  className={`input-field ${error ? 'input-error' : ''}`}
                  placeholder="At least 6 characters"
                />
              </div>
              <div className="mb-2">
                <label className="field-label" htmlFor="confirmPassword">Confirm new password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                  className={`input-field ${error ? 'input-error' : ''}`}
                  placeholder="Re-enter new password"
                />
                {error && <p className="field-error">{error}</p>}
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full mt-5">
                {submitting ? 'Saving…' : 'Set new password'}
              </button>
            </form>
          )}

          <p className="text-center text-sm mt-6" style={{ color: 'var(--color-ink-soft)' }}>
            <Link to="/login" className="font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
              Back to log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
