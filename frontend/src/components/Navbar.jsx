import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Activity, Menu, X, LogOut, ChevronDown, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Avatar } from './UI';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/support', label: 'Support' },
];

const patientLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/prescriptions', label: 'Prescriptions' },
];

const doctorLinks = [{ to: '/doctor/dashboard', label: 'Dashboard' }];

export default function Navbar() {
  const { isAuthenticated, isDoctor, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const links = isDoctor
    ? doctorLinks
    : isAuthenticated
      ? [...patientLinks, ...publicLinks.slice(1)]
      : publicLinks;

  const homeTo = isDoctor ? '/doctor/dashboard' : isAuthenticated ? '/dashboard' : '/';

  const linkClass = ({ isActive }) =>
    `text-sm font-medium whitespace-nowrap transition-colors ${
      isActive ? 'text-[var(--color-primary-dark)]' : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary-dark)]'
    }`;

  const handleLogout = () => {
    const wasDoctor = isDoctor;
    logout();
    setMenuOpen(false);
    setOpen(false);
    navigate(wasDoctor ? '/doctor/login' : '/login');
  };

  return (
    <header className="sticky top-0 z-[1000] bg-white/90 backdrop-blur border-b" style={{ borderColor: 'var(--color-line)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to={homeTo} className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: isDoctor ? 'var(--color-amber)' : 'var(--color-primary)' }}>
              <Activity size={17} color="white" />
            </span>
            <span className="font-bold text-lg" style={{ color: 'var(--color-ink)' }}>MediQuick</span>
            {isDoctor && (
              <span className="chart-label ml-1 hidden sm:inline" style={{ color: 'var(--color-amber)' }}>DOCTOR PORTAL</span>
            )}
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated || isDoctor ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-black/5 transition-colors"
                >
                  <Avatar name={user?.name} size={32} />
                  <ChevronDown size={15} style={{ color: 'var(--color-ink-soft)' }} />
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border z-20 py-1.5" style={{ borderColor: 'var(--color-line)' }}>
                      <div className="px-3.5 py-2 border-b" style={{ borderColor: 'var(--color-line)' }}>
                        <p className="text-sm font-semibold truncate">{isDoctor ? `Dr. ${user?.name}` : user?.name}</p>
                        <p className="text-xs truncate" style={{ color: 'var(--color-ink-soft)' }}>{user?.email}</p>
                      </div>
                      {!isDoctor && (
                        <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3.5 py-2 text-sm hover:bg-[var(--color-primary-soft)]">
                          My Profile
                        </Link>
                      )}
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 text-left px-3.5 py-2 text-sm hover:bg-[var(--color-red-soft)]" style={{ color: 'var(--color-red)' }}>
                        <LogOut size={14} /> Log out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link to="/doctor/login" className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--color-ink-soft)' }}>
                  <Stethoscope size={13} /> Doctor login
                </Link>
                <Link to="/login" className="btn-ghost !py-2 !px-4 text-sm">Log in</Link>
                <Link to="/register" className="btn-primary !py-2 !px-4 text-sm">Register</Link>
              </>
            )}
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t px-4 sm:px-6 py-3 space-y-1 bg-white" style={{ borderColor: 'var(--color-line)' }}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-sm font-medium ${isActive ? 'text-[var(--color-primary-dark)]' : 'text-[var(--color-ink-soft)]'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            {isAuthenticated || isDoctor ? (
              <>
                {!isDoctor && <Link to="/profile" onClick={() => setOpen(false)} className="btn-ghost !py-2 text-sm w-full">My Profile</Link>}
                <button onClick={handleLogout} className="btn-accent !py-2 text-sm w-full">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost !py-2 text-sm w-full">Log in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary !py-2 text-sm w-full">Register</Link>
                <Link to="/doctor/login" onClick={() => setOpen(false)} className="text-xs font-semibold text-center py-2 flex items-center justify-center gap-1" style={{ color: 'var(--color-ink-soft)' }}>
                  <Stethoscope size={13} /> Doctor login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
