import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Home } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './Pages.css';

export interface NotFoundPageProps {
  locale: 'EN' | 'ML';
  onToggleLocale: () => void;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  locale,
  onToggleLocale,
  onNavigate,
}) => {
  const [lookOffset, setLookOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setLookOffset({
      x: Math.max(-4, Math.min(4, nx * 4)),
      y: Math.max(-3, Math.min(3, ny * 3)),
    });
  };

  return (
    <div className="pnl-page" onPointerMove={handlePointerMove}>
      <header className="pnl-topbar">
        <button
          type="button"
          className="pnl-plain-btn"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          onClick={() => onNavigate('/')}
        >
          <BrandLogo variant="header" />
        </button>

        <nav className="pnl-404-pillnav" aria-label="404 navigation">
          <button type="button" onClick={() => onNavigate('/')}>
            Landing
          </button>
          <button type="button" onClick={() => onNavigate('/login')}>
            Sign in
          </button>
          <button type="button" onClick={() => onNavigate('/app')}>
            Dashboard
          </button>
        </nav>

        <div className="pnl-topbar-actions">
          <span className="pnl-404-meta">ERR · 404</span>
          <button
            type="button"
            className="pnl-locale-pill"
            onClick={onToggleLocale}
          >
            <span>{locale}</span>
            <ChevronDown size={13} strokeWidth={2} />
          </button>
        </div>
      </header>

      <main className="pnl-container pnl-404-stage">
        <section>
          <span className="pnl-404-kicker">ROUTE · NOT FOUND</span>
          <h1 className="pnl-404-headline">
            404,
            <br />
            wrong aisle,
            <br />
            big feelings
            <span className="pnl-404-dot" aria-hidden="true" />
          </h1>
          <p className="pnl-lead">
            {locale === 'EN' ? (
              <>
                This ERP path isn&apos;t on the ledger. Grab a Laddu
                <span className="pnl-laddu" aria-hidden="true" /> and head back.
              </>
            ) : (
              <>
                ഈ റൂട്ട് ലഡ്ജറിൽ ഇല്ല. ഒരു ലഡ്ഡു
                <span className="pnl-laddu" aria-hidden="true" /> എടുത്ത് മടങ്ങാം.
              </>
            )}
          </p>

          <div className="pnl-hero-actions">
            <button
              type="button"
              className="pnl-btn-primary"
              onClick={() => onNavigate('/login')}
            >
              <ArrowLeft size={16} />
              <span>Back to Sign In</span>
            </button>
            <button
              type="button"
              className="pnl-btn-secondary"
              onClick={() => onNavigate('/')}
            >
              <Home size={16} />
              <span>Landing</span>
            </button>
          </div>
        </section>

        <figure className="pnl-404-creature-wrap" aria-label="Peekaboo mascot">
          <svg
            viewBox="0 0 420 230"
            className="pnl-404-creature pnl-drift-layer"
            role="img"
            aria-label="Peekaboo dark purple cat with amber eyes"
          >
            <ellipse cx="215" cy="214" rx="165" ry="12" fill="rgba(74, 53, 128, 0.14)" />
            <path
              d="M325 198 C372 196, 396 164, 386 124 C381 105, 362 103, 358 120 C354 137, 365 156, 344 168 C332 175, 318 176, 304 176 Z"
              fill="#171224"
            />
            <path
              d="M95 198 C108 130, 165 96, 245 98 C312 100, 348 136, 354 198 Z"
              fill="#171224"
            />
            <path d="M148 112 L134 52 L184 96 Z" fill="#171224" />
            <path d="M153 105 L144 68 L175 96 Z" fill="#c989a8" opacity="0.72" />
            <path d="M262 105 L304 56 L296 118 Z" fill="#171224" />
            <path d="M268 106 L295 73 L290 112 Z" fill="#c989a8" opacity="0.72" />
            <ellipse cx="218" cy="166" rx="88" ry="48" fill="#120f1d" />
            <g transform={`translate(${lookOffset.x}, ${lookOffset.y})`}>
              <ellipse cx="182" cy="166" rx="17" ry="21" fill="#f3b63f" />
              <ellipse cx="182" cy="167" rx="6.5" ry="15" fill="#120f1d" />
              <circle cx="176" cy="158" r="4" fill="#ffffff" />
              <ellipse cx="254" cy="166" rx="17" ry="21" fill="#f3b63f" />
              <ellipse cx="254" cy="167" rx="6.5" ry="15" fill="#120f1d" />
              <circle cx="248" cy="158" r="4" fill="#ffffff" />
            </g>
            <path d="M218 184 L211 192 L225 192 Z" fill="#6b49c6" />
            <ellipse cx="116" cy="199" rx="44" ry="14" fill="#171224" />
            <ellipse cx="318" cy="199" rx="42" ry="14" fill="#171224" />
          </svg>
        </figure>
      </main>
    </div>
  );
};
