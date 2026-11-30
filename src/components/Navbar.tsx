import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/courses/quantum-physics', label: 'Quantum Physics' },
  { to: '/courses/encryption', label: 'Encryption' },
  { to: '/courses/ai', label: 'AI' },
  { to: '/certificates', label: 'Certificates' },
];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-black/8 bg-bg-raise/95 p-1.5 shadow-[0_12px_30px_-16px_rgba(20,20,20,0.35)] backdrop-blur">
        <Link to="/" className="font-display rounded-full bg-bg-base px-4 py-2 text-sm">
          PhantomQ<sup className="text-[0.55em]">®</sup>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.slice(1).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `label-mono rounded-full px-3 py-2 transition-colors ${
                  isActive ? 'bg-bg-sunken text-ink-1' : 'text-ink-3 hover:text-ink-1'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/courses/quantum-physics" className="btn-primary text-xs">
          Start learning <span aria-hidden="true">{'↗'}</span>
        </Link>
      </div>
    </header>
  );
}
