// src/components/SiteChrome.tsx
import type { ReactNode } from 'react';
import { MinimalFooter, type MinimalFooterProps } from './MinimalFooter';
import { BrandLogo } from './BrandLogo';

export interface SiteChromeProps {
  children: ReactNode;
  className?: string;
  showFooter?: boolean;
  footerProps?: MinimalFooterProps;
}

export function SiteChrome({
  children,
  className = '',
  showFooter = true,
  footerProps,
}: SiteChromeProps) {
  return (
    <div className={`site-chrome ${className}`.trim()}>
      <header className="site-header">
        <div className="container site-header__inner">
          <div className="site-header__brand">
            <BrandLogo
              href="#/"
              height="clamp(34px, 4.5vw, 42px)"
              alt="Punyalan Ltd"
              className="site-header__logo"
            />
          </div>
        </div>
      </header>

      <main className="site-main">{children}</main>

      {showFooter ? <MinimalFooter {...footerProps} /> : null}
    </div>
  );
}
