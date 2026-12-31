import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppIcon } from './components/ui/AppIcon';

type Notice = 'google' | 'passkey' | null;

function BrandMark() {
  return <div className="brand-lockup" aria-label="Punyalan">
    <div className="brand-mark" aria-hidden="true"><span>P</span><i /></div>
    <span className="brand-name">punyalan<span>.</span></span>
  </div>;
}

function App() {
  const [notice, setNotice] = useState<Notice>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const showNotice = (kind: Exclude<Notice, null>) => {
    setNotice(kind);
    window.setTimeout(() => setNotice(null), 4200);
  };

  return <main className={dark ? 'app-shell theme-dark' : 'app-shell'}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <BrandMark />
      <div className="topbar-actions">
        <span className="secure-label"><AppIcon name="shield-check" size="sm" /> Secure workspace</span>
        <button className="icon-button theme-toggle" type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(v => !v)}>
          {dark ? <AppIcon name="sun" size="md" /> : <AppIcon name="moon" size="md" />}
        </button>
      </div>
    </header>

    <section className="auth-layout" aria-label="Sign in to Punyalan">
      <div className="welcome-panel">
        <div className="welcome-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> BUSINESS, IN BALANCE</div>
          <h1>Make room for<br /><em>better work.</em></h1>
          <p className="welcome-description">One thoughtful workspace for the people, products and everyday decisions that keep your business moving.</p>
          <div className="trust-note">
            <div className="trust-icon"><AppIcon name="lock-keyhole" size="md" /></div>
            <div><strong>Your work stays yours.</strong><span>Private access, built around your role.</span></div>
          </div>
        </div>
        <div className="decorative-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card art-card-back"><span /><span /><span /></div>
          <div className="art-card art-card-front">
            <div className="art-card-top"><div className="art-mini-mark">P</div><span>WORKSPACE</span><i /></div>
            <div className="art-lines"><b /><b /><b /></div>
            <div className="art-card-bottom"><div /><div /><div /></div>
          </div>
          <div className="art-sparkle sparkle-one"><AppIcon name="sparkles" size="lg" /></div><div className="art-sparkle sparkle-two"><span /></div>
        </div>
        <div className="welcome-footer"><span>BUILT FOR THE WAY YOU WORK</span><span>01 — SIMPLE BY DESIGN</span></div>
      </div>

      <div className="form-panel">
        <div className="auth-card">
          <div className="mobile-brand"><BrandMark /></div>
          <div className="form-heading">
            <div className="form-kicker">YOUR WORKSPACE AWAITS</div>
            <h2>Welcome back<span>.</span></h2>
            <p>Sign in to continue to your Punyalan workspace.</p>
          </div>
          <div className="sign-in-actions">
            <button className="google-button" type="button" onClick={() => showNotice('google')}>
              <span className="google-g" aria-hidden="true">G</span><span>Continue with Google</span><AppIcon name="arrow-right" size="md" className="button-arrow" />
            </button>
            <div className="separator"><span /><small>OR</small><span /></div>
            <button className="passkey-button" type="button" onClick={() => showNotice('passkey')}>
              <span className="passkey-icon"><AppIcon name="fingerprint" size="lg" /></span>
              <span className="passkey-copy"><strong>Use a passkey</strong><small>Fingerprint, face or device screen lock</small></span>
              <ArrowRight className="passkey-arrow" size={18} />
            </button>
          </div>
          <div className="privacy-note"><AppIcon name="shield-check" size="sm" /><span>Your sign-in is protected. We never see your device biometrics.</span></div>
          <button className="help-link" type="button" onClick={() => setHelpOpen(true)}><AppIcon name="circle-help" size="sm" /> Having trouble signing in?</button>
        </div>
        <footer className="form-footer"><span>© 2027 Punyalan Ltd.</span><span className="footer-status"><i /> AUTHENTICATION PREVIEW</span></footer>
      </div>
    </section>

    {notice && <div className="toast" role="status">
      <div className="toast-icon"><AppIcon name="check" size="sm" /></div>
      <div><strong>{notice === 'google' ? 'Google sign-in preview' : 'Passkey preview'}</strong>
        <span>{notice === 'google' ? 'Google authentication will be connected in a later phase.' : 'Passkey registration and verification are not connected yet.'}</span></div>
      <button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><AppIcon name="x" size="sm" /></button>
    </div>}

    {helpOpen && <div className="modal-backdrop" role="presentation" onClick={() => setHelpOpen(false)}>
      <section className="help-modal" role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={event => event.stopPropagation()}>
        <button className="modal-close icon-button" type="button" aria-label="Close help" onClick={() => setHelpOpen(false)}><AppIcon name="x" size="md" /></button>
        <div className="modal-icon"><AppIcon name="mail" size="lg" /></div>
        <div className="form-kicker">SIGN-IN SUPPORT</div><h3 id="help-title">A little help?</h3>
        <p>This is an interface preview. Google sign-in, passkeys and account recovery will become available after the authentication service is integrated.</p>
        <button className="modal-done" type="button" onClick={() => setHelpOpen(false)}>Got it <AppIcon name="arrow-right" size="sm" /></button>
      </section>
    </div>}
  </main>;
}

export default App;
