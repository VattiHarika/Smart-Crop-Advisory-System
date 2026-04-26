import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar animate-fade">
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Sprout color="var(--primary)" size={32} />
        SmartCrop
      </Link>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>Dashboard</Link>
        <Link to="/detect" className={isActive('/detect')}>Disease Detection</Link>
        {token ? (
          <a href="#" onClick={handleLogout}>Logout</a>
        ) : (
          <Link to="/login" className={isActive('/login')}>Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
