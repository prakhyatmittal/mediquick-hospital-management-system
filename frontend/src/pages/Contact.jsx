import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { PageHeader } from '../components/UI';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const { notify } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please enter a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
    notify('Message sent — we\'ll get back to you soon.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <PageHeader eyebrow="GET IN TOUCH" title="Contact us" description="Questions or concerns? Send us a message and we'll get back to you." />

      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} noValidate className="md:col-span-3 tab-card p-6 sm:p-8">
          <div className="mb-4">
            <label className="field-label" htmlFor="name">Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className={`input-field ${errors.name ? 'input-error' : ''}`} placeholder="Your full name" />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label className="field-label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={`input-field ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>
          <div className="mb-6">
            <label className="field-label" htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} className={`input-field resize-none ${errors.message ? 'input-error' : ''}`} placeholder="Write your message here…" />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>
          <button type="submit" className="btn-primary">
            <Send size={16} /> Send message
          </button>
          {sent && <p className="text-xs mt-3" style={{ color: 'var(--color-ink-soft)' }}>This is a demo form — no message is actually sent anywhere.</p>}
        </form>

        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="tab-card p-5 flex items-start gap-3">
            <MapPin size={18} style={{ color: 'var(--color-primary)' }} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>Main Campus</p>
              <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>MediQuick, Delhi, India</p>
            </div>
          </div>
          <div className="tab-card p-5 flex items-start gap-3">
            <Phone size={18} style={{ color: 'var(--color-primary)' }} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>Phone</p>
              <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>+91 12345 67890</p>
            </div>
          </div>
          <div className="tab-card p-5 flex items-start gap-3">
            <Mail size={18} style={{ color: 'var(--color-primary)' }} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>Email</p>
              <p className="text-sm" style={{ color: 'var(--color-ink-soft)' }}>support@mediquick.example</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
