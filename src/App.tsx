import { useState } from 'react';
import { ArrowRight, Fingerprint, ShieldCheck, Sparkles } from 'lucide-react';
import './styles/auth.css';

function App() {
  const [rememberMe, setRememberMe] = useState(false);
  const [notice, setNotice] = useState('');

  return (
    <div className="bento-page">
      <main className="bento-grid" aria-label="Punyalan sign in">
        <header className="bento-card card-brand">
          <div className="brand-row">
            <div className="logo-badge" aria-label="Punyalan logo">P<span className="logo-dot">.</span></div>
            <span className="brand-name">Punyalan.</span>
          </div>
          <span className="pwa-pill"><Sparkles size={14} /> PWA</span>
        </header>

        <section className="bento-card card-hero">
          <h1 className="hero-title">Smart.<br />Simple.<br />Seamless.</h1>
          <p className="hero-subtitle">Made by a mallu for a Laddu<span className="laddu-accent" aria-hidden="true" />!</p>
        </section>

        <aside className="bento-card card-accent" aria-hidden="true">
          <div className="accent-circle" />
          <div className="accent-badge"><ShieldCheck size={18} /><span>Private &amp; Secure</span></div>
        </aside>

        <section className="bento-card card-auth" aria-label="Sign in options">
          <button type="button" className="continue-btn" onClick={() => setNotice('Google sign-in will be connected here.')}>
            <span className="google-glyph" aria-hidden="true">G</span>
            <span className="continue-right"><span>Continue</span><ArrowRight size={20} strokeWidth={1.8} /></span>
          </button>
          <div className="auth-meta">
            <label className="remember-label">
              <input type="checkbox" checked={rememberMe} onChange={event => setRememberMe(event.target.checked)} className="remember-checkbox" />
              <span>Remember me</span>
            </label>
            <button type="button" className="trouble-link" onClick={() => setNotice('Sign-in help will be connected here.')}>Trouble sign in ?</button>
          </div>
        </section>

        <button type="button" className="bento-card card-biometric" onClick={() => setNotice('Biometric sign-in will be connected here.')} aria-label="Sign in with fingerprint">
          <Fingerprint size={34} strokeWidth={1.4} color="#4a3580" />
          <span className="biometric-label">Biometric sign in</span>
        </button>
      </main>
      {notice && <div className="bento-notice" role="status"><span>{notice}</span><button type="button" onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
    </div>
  );
}

export default App;
