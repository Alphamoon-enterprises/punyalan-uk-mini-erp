import React, { useState } from 'react';
import { ArrowRight, Download, Layers, Sparkles } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';
import './PublicPages.css';

export interface LandingPageProps {
  onNavigate?: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { landingPage } = placeholders;
  const [activeSlide, setActiveSlide] = useState(0);
  const [installNotice, setInstallNotice] = useState<string | null>(null);
  const slide = landingPage.slides[activeSlide];

  const handleInstall = () => {
    setInstallNotice(
      'PWA install button is wired for UI preview. Connect manifest & beforeinstallprompt for live install.'
    );
    window.setTimeout(() => setInstallNotice(null), 3500);
  };

  return (
    <div className="pnl-site-shell">
      <SiteHeader onNavigate={onNavigate} onInstallClick={handleInstall} />
      <main className="pnl-site-main pnl-site-wrap">
        <section id="hero" className="pnl-hero-card">
          <div className="pnl-hero-top">
            <div>
              <span className="pnl-pill">{landingPage.heroBadge}</span>
              <h1 className="pnl-hero-title">{landingPage.heroTitle}</h1>
              <p className="pnl-hero-lead">{landingPage.heroSubtitle}</p>
              <div className="pnl-hero-cta-row">
                <button type="button" className="pnl-btn-primary" onClick={handleInstall}>
                  <Download size={16} /><span>Download &amp; Install PWA</span>
                </button>
                <a href="/welcome" className="pnl-btn-secondary" onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('/welcome');
                }}>
                  <span>Welcome Preview</span><ArrowRight size={16} />
                </a>
              </div>
            </div>
            <div className="pnl-hero-visual">
              <div>
                <span className="pnl-pill is-dark">{slide.meta}</span>
                <h2 style={{ margin: '14px 0 6px', fontFamily: 'var(--pnl-font-ui)', fontSize: 24 }}>{slide.title}</h2>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(255, 255, 255, 0.78)' }}>{slide.summary}</p>
              </div>
              <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.65)' }}>Bento UI · Dark Purple &amp; Snow</span>
            </div>
          </div>
          <div className="pnl-carousel-row" role="tablist" aria-label="Hero slides">
            {landingPage.slides.map((item, idx) => (
              <button key={item.id} type="button" role="tab" aria-selected={idx === activeSlide}
                className={`pnl-carousel-item ${idx === activeSlide ? 'is-active' : ''}`}
                onClick={() => setActiveSlide(idx)}>
                <strong>{item.title}</strong><span>{item.meta}</span>
              </button>
            ))}
          </div>
        </section>
        <section id="modules" className="pnl-spotlight-row">
          <div className="pnl-spotlight-art">
            <span className="pnl-pill is-dark"><Layers size={14} /><span>Bento Layout Preview</span></span>
            <svg viewBox="0 0 280 150" fill="none" aria-hidden="true" style={{ width: '100%', height: 'auto' }}>
              <rect x="8" y="12" width="160" height="62" rx="14" fill="rgba(255,255,255,0.12)" />
              <rect x="180" y="12" width="92" height="126" rx="14" fill="#6347ad" fillOpacity="0.65" />
              <rect x="8" y="86" width="74" height="52" rx="14" fill="rgba(255,255,255,0.08)" />
              <rect x="94" y="86" width="74" height="52" rx="14" fill="rgba(255,255,255,0.16)" />
            </svg>
            <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.7)' }}>Sample UI layout · Prototype only</span>
          </div>
          <div className="pnl-spotlight-copy">
            <span className="pnl-pill" style={{ width: 'fit-content' }}><Sparkles size={13} /><span>{landingPage.spotlight.eyebrow}</span></span>
            <h2>{landingPage.spotlight.headline}</h2>
            <p className="pnl-spotlight-slogan">{landingPage.spotlight.slogan}</p>
            <p>{landingPage.spotlight.supportText}</p>
          </div>
        </section>
        <section id="capabilities" className="pnl-capabilities-grid">
          {landingPage.capabilities.map((pillar) => (
            <article key={pillar.id} className="pnl-cap-card">
              <span className="pnl-pill" style={{ width: 'fit-content' }}>{pillar.badge}</span>
              <h3>{pillar.title}</h3><p>{pillar.description}</p>
              <ul className="pnl-cap-list">{pillar.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
      {installNotice && <div className="pnl-toast" role="status" aria-live="polite">{installNotice}</div>}
    </div>
  );
};
