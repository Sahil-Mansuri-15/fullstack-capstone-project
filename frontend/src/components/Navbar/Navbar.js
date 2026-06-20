import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../AuthContext.jsx';

function Navbar() {
  const { isLoggedIn, userName, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true"></span>
          GiftLink
        </Link>
        <div className="nav-links">
          <NavLink to="/" end>
            Browse
          </NavLink>
          <NavLink to="/search">Search</NavLink>
          {isLoggedIn ? (
            <>
              <span className="eyebrow">Hi, {userName}</span>
              <button className="btn btn-outline" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
