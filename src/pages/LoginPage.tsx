import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Fingerprint } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './LoginPage.css';

interface ShowcaseSlide {
  id: string;
  tag: string;
  caption: string;
  meta: string;
  imageUrl: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'quiet-craft',
    tag: 'Selected Works',
    caption: 'Calm operations at edge speed',
    meta: 'Punyalan ERP · erp-mini.pages.dev',
    imageUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'clarity',
    tag: 'Zero Noise',
    caption: 'Identity first, friction last',
    meta: 'Google & Passkey / Biometrics',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
  },
];

export interface LoginPageProps {
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
  onGoogleContinue: () => void;
  onBiometricSignIn: () => void;
}

const GoogleMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33A9 9 0 0 0 9 18Z"
    />
    <path
      fill="#FBBC05"
      d="M3.97 10.71A5.41 5.41 0 0 1 3.69 9c0-.6.1-1.18.28-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.04l3.01-2.33Z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3.01 2.33c.71-2.13 2.69-3.71 5.03-3.71Z"
    />
  </svg>
);

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigate,
  onGoogleContinue,
  onBiometricSignIn,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = SLIDES[slideIndex];

  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <div className="pnl-login-root">
      <aside className="pnl-showcase" aria-label="Punyalan showcase">
        <div
          className="pnl-showcase-bg pnl-drift-layer"
          style={{ backgroundImage: `url(${slide.imageUrl})` }}
        />
        <div className="pnl-showcase-scrim" />

        <div className="pnl-showcase-top">
          <button
            type="button"
            className="pnl-showcase-home"
            onClick={() => onNavigate('/')}
          >
            <BrandLogo variant="showcase" />
          </button>
          <span className="pnl-tag">{slide.tag}</span>
        </div>

        <div className="pnl-showcase-bottom">
          <div>
            <div className="pnl-caption">{slide.caption}</div>
            <div className="pnl-meta">{slide.meta}</div>
          </div>

          <div className="pnl-nav">
            <button type="button" onClick={handlePrev} aria-label="Previous showcase">
              <ArrowLeft size={14} strokeWidth={1.75} />
            </button>
            <button type="button" onClick={handleNext} aria-label="Next showcase">
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </aside>

      <main className="pnl-auth">
        <header className="pnl-auth-top">
          <button
            type="button"
            className="pnl-plain-btn"
            onClick={() => onNavigate('/')}
          >
            <BrandLogo variant="header" />
          </button>
        </header>

        <section className="pnl-auth-hero">
          <h1 className="pnl-heading">
            Smart.
            <br />
            Simple.
            <br />
            Seamless.
          </h1>
          <p className="pnl-subheading">
            Made by a mallu
            <br />
            for a Laddu
            <span className="pnl-laddu" aria-hidden="true" />!
          </p>
        </section>

        <footer className="pnl-auth-bottom">
          <button
            type="button"
            className="pnl-google-btn"
            onClick={onGoogleContinue}
          >
            <GoogleMark />
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            className="pnl-bio-icon-btn"
            onClick={onBiometricSignIn}
            aria-label="Continue with biometrics"
            title="Continue with biometrics"
          >
            <Fingerprint size={20} strokeWidth={1.75} />
          </button>
        </footer>
      </main>
    </div>
  );
};
