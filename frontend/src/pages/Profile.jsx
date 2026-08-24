import { useState } from 'react';
import { Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PageHeader, Avatar } from '../components/UI';

export default function Profile() {
  const { user, updateProfile, changePassword } = useAuth();
  const { notify } = useToast();

  const [form, setForm] = useState({
    name: user.name || '',
    phone: user.phone || '',
    dob: user.dob || '',
    gender: user.gender || '',
    bloodGroup: user.bloodGroup || '',
    address: user.address || '',
    emergencyContact: user.emergencyContact || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwError, setPwError] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile(form);
      notify('Profile updated.', 'success');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePwChange = (e) => {
    const { name, value } = e.target;
    setPwForm((f) => ({ ...f, [name]: value }));
    setPwError('');
  };

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError('New passwords do not match.');
      return;
    }
    setSavingPw(true);
    try {
      await changePassword(pwForm);
      notify('Password changed.', 'success');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwError(err.message);
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <PageHeader eyebrow="ACCOUNT" title="My profile" />

      <div className="flex items-center gap-4 mb-8">
        <Avatar name={user.name} size={56} />
        <div>
          <p className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>{user.name}</p>
          <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>{user.email}</p>
        </div>
      </div>

      <form onSubmit={handleProfileSubmit} className="tab-card p-6 sm:p-8 mb-6">
        <h2 className="font-semibold mb-5" style={{ color: 'var(--color-ink)' }}>Personal details</h2>
        <div className="grid sm:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="field-label" htmlFor="name">Full name</label>
            <input id="name" name="name" value={form.name} onChange={handleProfileChange} className="input-field" />
          </div>
          <div>
            <label className="field-label" htmlFor="phone">Phone</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleProfileChange} className="input-field" placeholder="+1 555 123 4567" />
          </div>
          <div>
            <label className="field-label" htmlFor="dob">Date of birth</label>
            <input id="dob" name="dob" type="date" value={form.dob} onChange={handleProfileChange} className="input-field" max={new Date().toISOString().slice(0, 10)} />
          </div>
          <div>
            <label className="field-label" htmlFor="gender">Gender</label>
            <select id="gender" name="gender" value={form.gender} onChange={handleProfileChange} className="input-field">
              <option value="">Prefer not to say</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="bloodGroup">Blood group</label>
            <select id="bloodGroup" name="bloodGroup" value={form.bloodGroup} onChange={handleProfileChange} className="input-field">
              <option value="">Unknown</option>
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="emergencyContact">Emergency contact</label>
            <input id="emergencyContact" name="emergencyContact" value={form.emergencyContact} onChange={handleProfileChange} className="input-field" placeholder="Name and phone number" />
          </div>
        </div>
        <div className="mb-6">
          <label className="field-label" htmlFor="address">Address</label>
          <textarea id="address" name="address" rows={2} value={form.address} onChange={handleProfileChange} className="input-field resize-none" />
        </div>
        <button type="submit" disabled={savingProfile} className="btn-primary">
          <Save size={16} /> {savingProfile ? 'Saving…' : 'Save changes'}
        </button>
      </form>

      <form onSubmit={handlePwSubmit} className="tab-card p-6 sm:p-8" style={{ '--tab-color': 'var(--color-accent)' }}>
        <h2 className="font-semibold mb-5 flex items-center gap-2" style={{ color: 'var(--color-ink)' }}>
          <ShieldCheck size={18} style={{ color: 'var(--color-accent)' }} /> Change password
        </h2>
        <div className="grid sm:grid-cols-3 gap-5 mb-2">
          <div>
            <label className="field-label" htmlFor="currentPassword">Current password</label>
            <input id="currentPassword" name="currentPassword" type="password" value={pwForm.currentPassword} onChange={handlePwChange} className={`input-field ${pwError ? 'input-error' : ''}`} />
          </div>
          <div>
            <label className="field-label" htmlFor="newPassword">New password</label>
            <input id="newPassword" name="newPassword" type="password" value={pwForm.newPassword} onChange={handlePwChange} className={`input-field ${pwError ? 'input-error' : ''}`} />
          </div>
          <div>
            <label className="field-label" htmlFor="confirmPassword">Confirm new password</label>
            <input id="confirmPassword" name="confirmPassword" type="password" value={pwForm.confirmPassword} onChange={handlePwChange} className={`input-field ${pwError ? 'input-error' : ''}`} />
          </div>
        </div>
        {pwError && <p className="field-error mb-4">{pwError}</p>}
        <button type="submit" disabled={savingPw} className="btn-accent mt-3">
          {savingPw ? 'Updating…' : 'Update password'}
        </button>
      </form>
    </div>
  );
}
