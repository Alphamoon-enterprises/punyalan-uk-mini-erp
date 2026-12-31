import { useState } from 'react';
import { AppIcon } from './components/ui/AppIcon';

function App() {
  const [notice, setNotice] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <main className="app-shell login-viewport">
      <section className="login-screen" aria-label="Punyalan welcome and sign in">
        <div className="bg-shape-top" aria-hidden="true" />
        <div className="bg-shape-bottom" aria-hidden="true" />

        <div className="login-content">
          <header className="brand-header">
            <div className="logo-badge" aria-label="Punyalan logo">
              P<span className="logo-dot">.</span>
            </div>
            <div className="brand-name">Punyalan.</div>
          </header>

          <section className="hero-section">
            <h1 className="hero-title">Smart.<br />Simple.<br />Seamless.</h1>
            <p className="hero-subtitle">
              Made by a mallu<br />
              for a Laddu<span className="laddu-accent" aria-hidden="true" />!
            </p>
          </section>
        </div>

        <footer className="actions-section">
          <button type="button" className="continue-btn" onClick={() => setNotice(true)}>
            <span className="google-glyph" aria-hidden="true">G</span>
            <span className="continue-right">
              <span>Continue</span>
              <AppIcon name="arrow-right" size="lg" />
            </span>
          </button>

          <div className="fingerprint-wrap">
            <button type="button" className="fingerprint-btn" onClick={() => setNotice(true)} aria-label="Sign in with fingerprint">
              <AppIcon name="fingerprint" size="xl" />
            </button>
          </div>

          <div className="footer-row">
            <button type="button" className="trouble-link" onClick={() => setNotice(true)}>Trouble sign in ?</button>
            <label className="remember-label">
              <input type="checkbox" checked={rememberMe} onChange={event => setRememberMe(event.target.checked)} className="remember-checkbox" />
              <span>Remember me</span>
            </label>
          </div>
        </footer>
      </section>

      {notice && (
        <div className="toast" role="status">
          <div className="toast-icon"><AppIcon name="check" size="sm" /></div>
          <div><strong>Authentication preview</strong><span>Sign-in options will be connected when authentication is implemented.</span></div>
          <button type="button" aria-label="Dismiss message" onClick={() => setNotice(false)}><AppIcon name="x" size="sm" /></button>
        </div>
      )}
    </main>
  );
}

export default App;
