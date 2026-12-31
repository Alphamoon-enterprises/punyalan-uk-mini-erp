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
  const [started, setStarted] = useState(false);
  const [notice, setNotice] = useState(false);

  return <main className="app-shell login-minimal get-started-page">
    <section className="login-frame get-started-frame" aria-label="Welcome to Punyalan">
      <header className="login-brand"><BrandMark /></header>

      <div className="login-content get-started-content">
        <div className="form-heading">
          <div className="login-eyebrow">A BETTER WAY TO WORK</div>
          <h1>Business, made<br /><em>a little simpler.</em></h1>
          <p>A calmer way to manage the work that keeps your business moving.</p>
        </div>

        <div className="get-started-actions">
          <button className="google-button get-started-button" type="button" onClick={() => { setStarted(true); setNotice(true); }}>
            <span>Get started</span><AppIcon name="arrow-right" size="md" />
          </button>
        </div>
      </div>

      <footer className="login-footer">
        <span>Made by a mallu, for a Laddu!</span>
        <span>Powered by <b>Keshu BI</b></span>
      </footer>
    </section>
    {notice && <div className="toast" role="status">
      <div className="toast-icon"><AppIcon name="check" size="sm" /></div>
      <div><strong>Welcome to Punyalan</strong><span>Sign-in will be available on the next screen once authentication is connected.</span></div>
      <button type="button" aria-label="Dismiss message" onClick={() => {setNotice(false);setStarted(false);}}><AppIcon name="x" size="sm" /></button>
    </div>}
  </main>;
}

export default App;
