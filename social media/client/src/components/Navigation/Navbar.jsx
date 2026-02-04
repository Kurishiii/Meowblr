import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✨</span>
          <span className="brand-text">NostalgicSocial</span>
        </Link>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/browse" className="navbar-link" onClick={() => setMenuOpen(false)}>
            Browse
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/" className="navbar-link" onClick={() => setMenuOpen(false)}>
                Feed
              </Link>
              <Link to="/friends/requests" className="navbar-link" onClick={() => setMenuOpen(false)}>
                Friends
              </Link>
              <Link to="/customize" className="navbar-link" onClick={() => setMenuOpen(false)}>
                Customize
              </Link>
              <Link
                to={`/profile/${user?.username}`}
                className="navbar-link"
                onClick={() => setMenuOpen(false)}
              >
                My Profile
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-primary btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
