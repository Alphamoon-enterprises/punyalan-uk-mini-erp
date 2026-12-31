import { useState } from "react";
import { Bell, Compass, Home, UserRound } from "lucide-react";
import "./styles.css";

type Screen = "auth" | "home";
type Tab = "home" | "explore" | "activity" | "profile";

const tabs: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "activity", label: "Activity", icon: Bell },
  { id: "profile", label: "Profile", icon: UserRound },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("auth");
  const [activeTab, setActiveTab] = useState<Tab>("home");

  if (screen === "home") {
    return (
      <main className="mobile-app">
        <section className="empty-home" aria-label="Empty app home">
          <div className="home-topline">
            <div className="home-brand"><span className="brand-dot" /> Punyalan</div>
            <button className="home-avatar" aria-label="Profile" onClick={() => setActiveTab("profile")}>P</button>
          </div>
        </section>
        <nav className="floating-nav" aria-label="Bottom navigation">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={activeTab === id ? "nav-tab active" : "nav-tab"}
              onClick={() => setActiveTab(id)}
              aria-label={label}
              aria-current={activeTab === id ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={activeTab === id ? 2.4 : 1.8} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </main>
    );
  }

  return (
    <main className="auth-screen">
      <section className="auth-content">
        <div className="auth-logo" aria-hidden="true"><span>P</span></div>
        <div className="auth-copy">
          <p className="auth-eyebrow">PUNYALAN UK</p>
          <h1>Everything starts<br />with a simple hello.</h1>
          <p className="auth-subtitle">Your workspace, ready when you are.</p>
        </div>
        <div className="auth-actions">
          <button className="google-button" onClick={() => { setActiveTab("home"); setScreen("home"); }}>
            <span className="google-g" aria-hidden="true">G</span>
            <span>Sign up with Google</span>
          </button>
          <p className="auth-footnote">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </section>
      <div className="auth-bottom-mark">A calmer way to work.</div>
    </main>
  );
}
