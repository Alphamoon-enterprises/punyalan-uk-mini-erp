// src/components/SiteChrome.tsx
import type { ReactNode } from 'react';
import { BrandLogo } from './BrandLogo';
import { MinimalFooter } from './MinimalFooter';

export interface SiteChromeProps {
  children: ReactNode;
}

export function SiteChrome({ children }: SiteChromeProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      {/* Intentionally logo-only on the left */}
      <header className="site-header">
        <div className="container site-header__inner">
          <BrandLogo href="#/" height={28} />
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <MinimalFooter />
    </div>
  );
}
