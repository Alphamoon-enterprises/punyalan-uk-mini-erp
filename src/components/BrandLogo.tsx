import React from 'react';

export interface BrandLogoProps {
  variant?: 'header' | 'dark';
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', subtitle }) => (
  <span className={`pnl-brand-logo pnl-brand-logo--${variant}`}>
    <img
      src="https://www.punyalan.uk/images/logo-white.svg"
      alt="Punyalan"
      className="pnl-brand-logo-image"
    />
    {subtitle && <small className="pnl-brand-logo-subtitle">{subtitle}</small>}
  </span>
);
