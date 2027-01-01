import { SiteChrome } from '../../components/SiteChrome';

export function WelcomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <SiteChrome>
      <main className="page page-section">
        <div className="card">
          <p className="eyebrow">Welcome</p>
          <h1>Hello, Hareesh Keshavan!</h1>
          <h2>Welcome to Punyalan Crew.</h2>
          <p>One crew. One workspace. Let’s make things move.</p>
          <button className="button" onClick={() => onNavigate('/auth')}>
            Continue
          </button>
        </div>
      </main>
    </SiteChrome>
  );
}
