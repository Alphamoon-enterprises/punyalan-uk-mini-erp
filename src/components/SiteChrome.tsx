import type { ReactNode } from 'react';

type SiteChromeProps = {
  children: ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  return <div className="site-chrome">{children}</div>;
}
