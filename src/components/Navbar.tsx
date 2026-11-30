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
    <header className="sticky top-0 z-50 border-b border-white/5 bg-bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">{'⚛️'}</span>
          <span className="font-display text-lg">Quantum Academy</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `label-mono rounded-lg px-3 py-2 transition-colors ${
                  isActive ? 'bg-white/8 text-ink-1' : 'text-ink-3 hover:text-ink-1'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
