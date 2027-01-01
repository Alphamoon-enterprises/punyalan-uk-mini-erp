export default function App() {
  return (
    <main className="app-shell">
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <img
          className="brand-mark"
          src="/assets/brand/punyalan-mark.svg"
          alt=""
          width="48"
          height="48"
        />
        <p className="eyebrow">PUNYALAN UK · MINI ERP</p>
        <h1 id="welcome-title">Your workspace is taking shape.</h1>
        <p className="intro">
          The application foundation is ready. The ERP screens can now be
          connected to the shared app shell and design system.
        </p>
        <span className="status-pill">UI foundation · Preview</span>
      </section>
    </main>
  );
}