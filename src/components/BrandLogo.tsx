import React, { useState } from 'react';

export const LOGO_WHITE_URL = 'https://punyalan.uk/images/logo-white.svg';

interface BrandLogoProps {
  variant?: 'showcase' | 'header';
  label?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  label = 'Punyalan.',
}) => {
  const [failed, setFailed] = useState(false);

  if (variant === 'showcase') {
    return (
      <span className="pnl-brand-lockup">
        {!failed ? (
          <img
            src={LOGO_WHITE_URL}
            alt={label}
            className="pnl-logo-img"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="pnl-logo-fallback">{label}</span>
        )}
      </span>
    );
  }

  return (
    <span className="pnl-brand-lockup">
      <span className="pnl-mark-badge" aria-hidden="true">
        {!failed ? (
          <img
            src={LOGO_WHITE_URL}
            alt=""
            className="pnl-mark-img"
            onError={() => setFailed(true)}
          />
        ) : (
          'P.'
        )}
      </span>
      <span className="pnl-brand-name">{label}</span>
    </span>
  );
};
