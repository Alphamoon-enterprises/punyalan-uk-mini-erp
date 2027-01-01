import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Fingerprint } from 'lucide-react';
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
  locale: 'EN' | 'ML';
  onToggleLocale: () => void;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
  onGoogleContinue: (rememberMe: boolean) => void;
  onBiometricSignIn: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  locale,
  onToggleLocale,
  onNavigate,
  onGoogleContinue,
  onBiometricSignIn,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);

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

          <button
            type="button"
            className="pnl-locale-pill"
            onClick={onToggleLocale}
          >
            <span>{locale}</span>
            <ChevronDown size={13} strokeWidth={2} />
          </button>
        </header>

        <section className="pnl-auth-center">
          <h1 className="pnl-heading">
            Smart.
            <br />
            Simple.
            <br />
            Seamless.
          </h1>
          <p className="pnl-subheading">
            {locale === 'EN' ? (
              <>
                Made by a mallu for a Laddu
                <span className="pnl-laddu" aria-hidden="true" />!
              </>
            ) : (
              <>
                ലഡ്ഡുവിനായി ഒരു മല്ലു നിർമ്മിച്ചത്
                <span className="pnl-laddu" aria-hidden="true" />!
              </>
            )}
          </p>

          <button
            type="button"
            className="pnl-btn-primary pnl-google-btn"
            onClick={() => onGoogleContinue(rememberMe)}
          >
            <span className="pnl-g" aria-hidden="true">
              G
            </span>
            <span className="pnl-google-label">
              <span>Continue with Google</span>
              <ArrowRight size={18} strokeWidth={1.8} />
            </span>
          </button>

          <button
            type="button"
            className="pnl-btn-secondary pnl-bio-btn"
            onClick={onBiometricSignIn}
          >
            <Fingerprint size={18} strokeWidth={1.6} />
            <span>Continue with biometrics</span>
          </button>
        </section>

        <footer className="pnl-auth-footer">
          <button
            type="button"
            className="pnl-link"
            onClick={() => onNavigate('/welcome')}
          >
            Trouble sign in ?
          </button>

          <label className="pnl-remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
        </footer>
      </main>
    </div>
  );
};
