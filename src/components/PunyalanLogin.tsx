import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Fingerprint } from 'lucide-react';
import './PunyalanLogin.css';

interface ShowcaseSlide {
  id: string;
  tag: string;
  caption: string;
  meta: string;
  imageUrl: string;
}

const LOGO_WHITE_URL = 'https://punyalan.uk/images/logo-white.svg';

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'quiet-craft',
    tag: 'Selected Works',
    caption: 'Calm operations at edge speed',
    meta: 'Punyalan ERP · Cloudflare Pages',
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

export interface PunyalanLoginProps {
  onGoogleContinue?: (rememberMe: boolean) => void;
  onBiometricSignIn?: () => void;
  onTroubleSignIn?: () => void;
}

export const PunyalanLogin: React.FC<PunyalanLoginProps> = ({
  onGoogleContinue,
  onBiometricSignIn,
  onTroubleSignIn,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);
  const [locale, setLocale] = useState<'EN' | 'ML'>('EN');
  const [logoFallback, setLogoFallback] = useState(false);

  const slide = SLIDES[slideIndex];

  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <div className="pnl-root">
      {/* Left minimal showcase */}
      <aside className="pnl-showcase" aria-label="Punyalan showcase">
        <div
          className="pnl-showcase-bg"
          style={{ backgroundImage: `url(${slide.imageUrl})` }}
        />
        <div className="pnl-showcase-scrim" />

        <div className="pnl-showcase-top">
          <div className="pnl-brand-lockup">
            {!logoFallback ? (
              <img
                src={LOGO_WHITE_URL}
                alt="Punyalan."
                className="pnl-logo-img"
                onError={() => setLogoFallback(true)}
              />
            ) : (
              <span className="pnl-logo-fallback">Punyalan.</span>
            )}
          </div>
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

      {/* Right minimal auth panel (Google + optional biometrics only) */}
      <main className="pnl-auth">
        <header className="pnl-auth-top">
          <div className="pnl-auth-brand">
            <span className="pnl-mark-badge" aria-hidden="true">
              {!logoFallback ? (
                <img
                  src={LOGO_WHITE_URL}
                  alt=""
                  className="pnl-mark-img"
                  onError={() => setLogoFallback(true)}
                />
              ) : (
                'P.'
              )}
            </span>
            <span className="pnl-brand-name">Punyalan.</span>
          </div>

          <button
            type="button"
            className="pnl-locale-pill"
            onClick={() => setLocale((prev) => (prev === 'EN' ? 'ML' : 'EN'))}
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
            Made by a mallu for a Laddu
            <span className="pnl-laddu" aria-hidden="true" />!
          </p>

          <button
            type="button"
            className="pnl-google-btn"
            onClick={() => onGoogleContinue?.(rememberMe)}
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
            className="pnl-bio-btn"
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
            onClick={onTroubleSignIn}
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

export default PunyalanLogin;
