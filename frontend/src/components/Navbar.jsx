import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { BACKEND_URL } from "../api.js";

function Navbar({ token, onLogout, user }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    if (loading) return;

    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/api/logout`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok && response.status !== 401) {
        throw new Error('Logout failed.');
      }

      sessionStorage.removeItem('token');
      onLogout();
    } catch {
      setError('Could not log out. Please try again.');
    } finally {
      setLoading(false);
    }
  }

 return (
  <header className="site-header">
    <nav className="navbar" aria-label="Main Navigation">
      <Link className="navbar-brand" to="/products">
        OUR STORE<span>.</span>
      </Link>
      <button
  className="navbar-toggle"
  type="button"
  aria-expanded={menuOpen}
  aria-controls="navbar-links"
  onClick={() => setMenuOpen((open) => !open)}
>
  {menuOpen ? 'Close' : 'Menu'}
</button>

      <div
  id="navbar-links"
  className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
  onClick={(event) => {
    if (event.target.closest('a, button')) {
      setMenuOpen(false);
    }
  }}
>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/cart">Cart</NavLink>

        {token ? (
          <>
            <NavLink to="/orders">My Orders</NavLink>

            {user?.is_admin ? (
              <NavLink to="/admin">Admin</NavLink>
            ) : null}

            <button
              className="navbar-logout"
              type="button"
              onClick={handleLogout}
              disabled={loading}
            >
              {loading ? 'Logging out...' : 'Logout'}
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink className="navbar-register" to="/register">
              Create Account
            </NavLink>
          </>
        )}
      </div>
    </nav>

    {error && (
      <p className="navbar-error" role="alert">
        {error}
      </p>
    )}
  </header>
);
}

export default Navbar;