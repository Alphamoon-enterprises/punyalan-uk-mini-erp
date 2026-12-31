import { useState } from 'react';
import { AppIcon } from './components/ui/AppIcon';

function BrandMark() {
  return <div className="reference-brand" aria-label="Punyalan">
    <div className="reference-mark" aria-hidden="true">P<span>.</span></div>
    <span className="reference-brand-name">Punyalan.</span>
  </div>;
}

function App() {
  const [notice, setNotice] = useState(false);
  const [remember, setRemember] = useState(false);

  return <main className="app-shell auth-reference">
    <section className="reference-screen" aria-label="Punyalan welcome and sign in">
      <div className="reference-shape reference-shape-top" aria-hidden="true" />
      <div className="reference-shape reference-shape-bottom" aria-hidden="true" />

      <div className="reference-content">
        <header className="reference-header"><BrandMark /></header>

        <section className="reference-hero">
          <h1>Smart.<br />Simple.<br />Seamless.</h1>
          <p>Made by a mallu<br />for a Laddu<span className="reference-laddu-dot" aria-hidden="true" />!</p>
        </section>
      </div>

      <section className="reference-actions" aria-label="Sign in options">
        <button className="reference-continue" type="button" onClick={() => setNotice(true)}>
          <span className="reference-google" aria-hidden="true">G</span>
          <span>Continue</span>
          <AppIcon name="arrow-right" size="lg" />
        </button>
        <button className="reference-fingerprint" type="button" aria-label="Biometric sign in" onClick={() => setNotice(true)}>
          <AppIcon name="fingerprint" size="xl" />
        </button>
        <div className="reference-options">
          <button type="button" onClick={() => setNotice(true)}>Trouble sign in ?</button>
          <label><input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} /> Remember me</label>
        </div>
      </section>
    </section>
    {notice && <div className="toast" role="status">
      <div className="toast-icon"><AppIcon name="check" size="sm" /></div>
      <div><strong>Authentication preview</strong><span>Sign-in options will be connected when authentication is implemented.</span></div>
      <button type="button" aria-label="Dismiss message" onClick={() => setNotice(false)}><AppIcon name="x" size="sm" /></button>
    </div>}
  </main>;
}

export default App;
