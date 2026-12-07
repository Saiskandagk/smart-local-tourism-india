import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Compass,
  Menu,
  X,
  User,
  ShieldCheck,
  LogOut,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/destinations', label: 'Places' },
    { to: '/homestays', label: 'Homestays' },
    { to: '/guides', label: 'Tour Guides' },
    { to: '/packages', label: 'Packages' },
    { to: '/food', label: 'Local Food' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/map-weather', label: 'Map & Weather' },
  ];

  const renderAuthButtons = (isMobile = false) =>
    user ? (
      <>
        {user.role === 'ADMIN' && (
          <Link
            to="/admin"
            className="btn btn-sm btn-secondary"
            onClick={() => setMenuOpen(false)}
          >
            <ShieldCheck size={16} /> Admin
          </Link>
        )}
        <Link
          to="/dashboard"
          className="btn btn-sm btn-primary"
          onClick={() => setMenuOpen(false)}
        >
          <User size={16} /> {user.fullName.split(' ')[0]}
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={16} /> {isMobile && 'Logout'}
        </button>
      </>
    ) : (
      <>
        <Link to="/login" className="btn btn-sm btn-secondary" onClick={() => setMenuOpen(false)}>
          <LogIn size={16} /> Login
        </Link>
        <Link to="/register" className="btn btn-sm btn-primary" onClick={() => setMenuOpen(false)}>
          Register
        </Link>
      </>
    );

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">
            <Compass size={22} />
          </span>
          <span>
            SMART LOCAL
            <span className="brand-sub">Explore India • 28 States &amp; 8 UTs</span>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="nav-mobile-auth">{renderAuthButtons(true)}</div>
        </nav>

        <div className="nav-actions">
          <div className="nav-auth-desktop">
            {renderAuthButtons(false)}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
