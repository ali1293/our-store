import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BACKEND_URL } from "../api.js";
function Login({onLogin}) {
    const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


async function handleSubmit(event) {
  event.preventDefault();

  if (loading) return;

  setError('');
  setLoading(true);

  try {
    const response = await fetch(`${BACKEND_URL}/api/login`,
       {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || 'Login failed.');
      return;
    }

  sessionStorage.setItem('token',data.token);
  onLogin(data.token);
  navigate('/products');
  } catch {
    setError('Could not connect to the server. Please try again.');
  } finally {
    setLoading(false);
  }
}

  return (
  <main className="auth-page">
    <div className="auth-layout">
      <section className="auth-intro" aria-labelledby="auth-intro-title">
        <Link className="auth-brand" to="/products">
          OUR STORE.
        </Link>

        <div>
          <span className="auth-eyebrow">YOUR EVERYDAY, REIMAGINED</span>
          <h2 id="auth-intro-title">
          Good to have{' '}<br />you back.
          </h2>
          <p>
            Discover your next favourite and keep all your orders
            in one place.
          </p>
        </div>

        <span className="auth-intro-footer">
          Everyday wear. Your own style.
        </span>
      </section>

      <section className="auth-form-panel" aria-labelledby="login-title">
        <span className="collection-eyebrow">YOUR ACCOUNT</span>
        <h1 id="login-title">Welcome back.</h1>
        <p className="auth-description">
          Enter your details to log in to your account.
        </p>

        {error && <p role="alert">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/register">Create an account</Link>
        </p>

        <Link className="auth-back-link" to="/products">
          <span aria-hidden="true">←</span> Back to collection
        </Link>
      </section>
    </div>
  </main>
);
}

export default Login;