import { Link } from "react-router-dom";
import { useState } from "react";
import { BACKEND_URL } from "../api.js";
function Register(){
const[name,setName]=useState('');
const[email,setEmail]=useState('');
const [password,setPassword]=useState('');
const [loading,setLoading]=useState(false);
const [error,setError]=useState('');
const[success,setSuccess]=useState('');



const[passwordConfirmation,setPasswordConfirmation]=useState('');
async function handleSubmit(event) {
    event.preventDefault();
    if(loading)return;
    setError('');
    setSuccess('');
    setLoading(true);
    try{
        const response=await fetch(`${BACKEND_URL}/api/register`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                Accept:'application/json',
            },
            body:JSON.stringify({
                name,
                email,
                password,
                password_confirmation:passwordConfirmation,
            }),
        });
        const data=await response.json();
        if(!response.ok){
            setError(data.message||'Registration failed');
            return;
        }
        setSuccess('Account created successfully,You can log in');
        setPassword('');
        setPasswordConfirmation('');


    }
    catch{
        setError('Could not connet to the server .please try again.');

    }
    finally{
        setLoading(false);
    }
}
   return (
  <main className="auth-page">
    <div className="auth-layout">
      <section className="auth-intro" aria-labelledby="register-intro-title">
        <Link className="auth-brand" to="/products">
          OUR STORE.
        </Link>

        <div>
          <span className="auth-eyebrow">MAKE YOURSELF AT HOME</span>
          <h2 id="register-intro-title">Your next favourite awaits.</h2>
          <p>
            Create an account to place orders and keep your
            shopping history in one place.
          </p>
        </div>

        <span className="auth-intro-footer">
          Everyday wear. Your own style.
        </span>
      </section>

      <section
        className="auth-form-panel"
        aria-labelledby="register-title"
      >
        <span className="collection-eyebrow">JOIN OUR STORE</span>
        <h1 id="register-title">Create your account.</h1>
        <p className="auth-description">
          A few details, and you’re ready to start shopping.
        </p>

        {error && <p role="alert">{error}</p>}

        {success && (
          <div className="auth-success">
            <p role="status">{success}</p>
            <Link className="view-cart-link" to="/login">
              Go to Login
            </Link>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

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
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              aria-describedby="password-help"
              required
            />
            <p className="auth-field-help" id="password-help">
              Use at least 8 characters.
            </p>
          </div>

          <div className="auth-field">
            <label htmlFor="password_confirmation">
              Confirm password
            </label>
            <input
              id="password_confirmation"
              name="password_confirmation"
              type="password"
              autoComplete="new-password"
              placeholder="Enter your password again"
              value={passwordConfirmation}
              onChange={(event) =>
                setPasswordConfirmation(event.target.value)
              }
              minLength={8}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link className="auth-back-link" to="/products">
          <span aria-hidden="true">←</span> Back to collection
        </Link>
      </section>
    </div>
  </main>
);
    
}
export default Register;