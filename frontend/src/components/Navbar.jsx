import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Pets' },
  { to: '/inventory', label: 'Inventory' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-8">
        <Link to="/" className="text-xl font-bold tracking-wide flex items-center gap-2">
          🐾 PetStore
        </Link>
        <div className="flex gap-4">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-3 py-1 rounded transition-colors ${
                pathname === to
                  ? 'bg-white text-blue-700 font-semibold'
                  : 'hover:bg-blue-600'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
