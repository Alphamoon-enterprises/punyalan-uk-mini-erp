import React from 'react';

export interface BrandLogoProps {
  variant?: 'header' | 'dark';
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', subtitle }) => (
  <span className={`pnl-brand-logo pnl-brand-logo--${variant}`}>
    <img src="/assets/brand/punyalan-mark.svg" alt="" width="38" height="38" />
    <span className="pnl-brand-logo-copy">
      <strong>PUNYALAN</strong>
      {subtitle && <small>{subtitle}</small>}
    </span>
  </span>
);
