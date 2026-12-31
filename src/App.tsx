import { useState } from 'react';
import { AppIcon } from './components/ui/AppIcon';

type Notice = 'google' | 'passkey' | null;

function BrandMark() {
  return <div className="brand-lockup brand-lockup-stacked" aria-label="Punyalan">
    <div className="brand-mark" aria-hidden="true"><span>P</span><i /></div>
    <span className="brand-name">punyalan<span>.</span></span>
  </div>;
}

function App() {
  const [notice, setNotice] = useState<Notice>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [remember, setRemember] = useState(true);

  const showNotice = (kind: Exclude<Notice, null>) => {
    setNotice(kind);
    window.setTimeout(() => setNotice(null), 4200);
  };

  return <main className="app-shell login-minimal">
    <section className="login-frame" aria-label="Sign in to Punyalan">
      <header className="login-brand"><BrandMark /></header>

      <div className="login-content">
        <div className="form-heading">
          <div className="login-eyebrow">A BETTER WAY TO WORK</div>
          <h1>Business, made<br /><em>a little simpler.</em></h1>
          <p>Welcome back. Let's get things moving.</p>
        </div>

        <div className="login-actions">
          <button className="google-button" type="button" onClick={() => showNotice('google')}>
            <span className="google-g" aria-hidden="true">G</span>
            <span>Continue with Google</span>
          </button>
          <button className="fingerprint-button" type="button" aria-label="Sign in with a passkey" title="Use a passkey" onClick={() => showNotice('passkey')}>
            <AppIcon name="fingerprint" size="lg" />
          </button>
        </div>

        <div className="login-options">
          <button className="help-link" type="button" onClick={() => setHelpOpen(true)}>Trouble signing in?</button>
          <label className="remember-option">
            <input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} />
            <span>Remember me</span>
          </label>
        </div>
      </div>

      <footer className="login-footer">
        <span>Made by a mallu, for a Laddu!</span>
        <span>Powered by <b>Keshu BI</b></span>
      </footer>
    </section>

    {notice && <div className="toast" role="status">
      <div className="toast-icon"><AppIcon name="check" size="sm" /></div>
      <div><strong>{notice === 'google' ? 'Google sign-in preview' : 'Passkey preview'}</strong>
        <span>{notice === 'google' ? 'Google authentication is not connected yet.' : 'Passkey authentication is not connected yet.'}</span></div>
      <button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><AppIcon name="x" size="sm" /></button>
    </div>}

    {helpOpen && <div className="modal-backdrop" role="presentation" onClick={() => setHelpOpen(false)}>
      <section className="help-modal" role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={event => event.stopPropagation()}>
        <button className="modal-close icon-button" type="button" aria-label="Close help" onClick={() => setHelpOpen(false)}><AppIcon name="x" size="md" /></button>
        <div className="form-kicker">SIGN-IN SUPPORT</div>
        <h3 id="help-title">Need a hand?</h3>
        <p>Google sign-in and passkeys will be available once authentication is connected.</p>
        <button className="modal-done" type="button" onClick={() => setHelpOpen(false)}>Got it</button>
      </section>
    </div>}
  </main>;
}

export default App;
