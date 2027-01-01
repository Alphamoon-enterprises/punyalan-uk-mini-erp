import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';
import './PublicPages.css';

export interface LandingPageProps {
  onNavigate?: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { media, landingPage } = placeholders;
  const [active, setActive] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const slides = landingPage.slides;
  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <div className="pnl-site-shell">
      <SiteHeader onNavigate={onNavigate} onInstallClick={next} />

      <main className="pnl-site-main pnl-site-wrap">
        <section className="pnl-frame">
          <div className="pnl-split">
            <div>
              <h1 className="pnl-display-title">
                {landingPage.titleLine1}
                <br />
                {landingPage.titleLine2}
              </h1>
              <p className="pnl-lead">{landingPage.subtitle}</p>
              <button
                type="button"
                className="pnl-cta-pill"
                onClick={() => onNavigate?.('/login')}
              >
                <span>{landingPage.cta}</span>
                <span className="pnl-cta-circle">
                  <ChevronRight size={16} />
                </span>
              </button>
            </div>

            <div className="pnl-media-box">
              {!imgFailed && media.heroImageUrl && (
                <img
                  src={media.heroImageUrl}
                  alt="Workspace preview"
                  loading="eager"
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
          </div>

          <div className="pnl-carousel-wrap">
            <button
              type="button"
              className="pnl-carousel-arrow"
              aria-label="Previous item"
              onClick={prev}
            >
              <ChevronLeft size={16} />
            </button>

            <div className="pnl-carousel-grid">
              {slides.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pnl-slide-card ${idx === active ? 'is-active' : ''}`}
                  onClick={() => setActive(idx)}
                >
                  {!imgFailed && media.heroImageUrl && (
                    <img
                      src={media.heroImageUrl}
                      alt=""
                      className="pnl-slide-thumb"
                      onError={() => setImgFailed(true)}
                    />
                  )}
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="pnl-carousel-arrow"
              aria-label="Next item"
              onClick={next}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
