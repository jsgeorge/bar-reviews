import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut, PenSquare } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onAuthClick }) {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Hipster's</Link>
      
      <ul className="nav-links">
        <li><Link to="/reviews">Reviews</Link></li>
        <li><Link to="/reviews?sort=top">Top Rated</Link></li>
        <li><a href="#about">About</a></li>
      </ul>

      <div className="nav-actions">
        {isAuthenticated ? (
          <div className="user-menu-container">
            <button 
              className="user-menu-trigger"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              <div className="user-avatar">
                {user?.username?.charAt(0).toUpperCase()}
              </div>
              <span className="user-name">{user?.username}</span>
            </button>
            
            {userMenuOpen && (
              <div className="user-menu">
                <Link 
                  to="/my-reviews" 
                  className="user-menu-item"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User size={16} />
                  My Reviews
                </Link>
                <Link 
                  to="/write-review" 
                  className="user-menu-item"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <PenSquare size={16} />
                  Write Review
                </Link>
                <button 
                  className="user-menu-item"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <button className="btn-ghost" onClick={() => onAuthClick('login')}>
              Sign In
            </button>
            <button className="btn btn-outline nav-btn" onClick={() => onAuthClick('register')}>
              Join Us
            </button>
          </>
        )}
      </div>

      <button 
        className="mobile-menu-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</Link>
          <Link to="/reviews?sort=top" onClick={() => setMobileMenuOpen(false)}>Top Rated</Link>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          {isAuthenticated ? (
            <>
              <Link to="/my-reviews" onClick={() => setMobileMenuOpen(false)}>My Reviews</Link>
              <Link to="/write-review" onClick={() => setMobileMenuOpen(false)}>Write Review</Link>
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => { onAuthClick('login'); setMobileMenuOpen(false); }}>
                Sign In
              </button>
              <button onClick={() => { onAuthClick('register'); setMobileMenuOpen(false); }}>
                Join Us
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
