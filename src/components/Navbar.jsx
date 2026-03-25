import { Link, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { DonorsContext } from '../context/DonorsContext';
import { Activity, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAdmin, setIsAdmin } = useContext(DonorsContext);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Register', path: '/register' },
    { name: 'Search Donors', path: '/search' },
    { name: 'Admin', path: '/admin' }
  ];

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link to="/" className="brand">
          <Activity size={28} className="brand-icon" />
          <span>LifeDrop</span>
        </Link>
        
        <div className="desktop-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <button 
              className="btn btn-outline nav-logout" 
              onClick={() => setIsAdmin(false)}
            >
              Logout Admin
            </button>
          )}
        </div>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <button 
              className="mobile-link logout" 
              onClick={() => {
                setIsAdmin(false);
                setIsOpen(false);
              }}
            >
              Logout Admin
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
