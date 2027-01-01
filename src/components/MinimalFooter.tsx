// src/components/MinimalFooter.tsx
import { BrandLogo } from './BrandLogo';

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  items: FooterLinkItem[];
}

export interface MinimalFooterProps {
  brandName?: string;
  bio?: string;
  groups?: FooterLinkGroup[];
  regionTag?: string;
  year?: number;
}

const DEFAULT_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Workspace',
    items: [
      { label: 'Sign In', href: '#/auth' },
      { label: 'UI Guidelines', href: '#/design-system' },
    ],
  },
  {
    title: 'Policies',
    items: [
      { label: 'Privacy', href: '#/privacy' },
      { label: 'Terms', href: '#/terms' },
    ],
  },
];

export function MinimalFooter({
  brandName = 'Punyalan Ltd',
  bio = "Internal workspace for Punyalan Ltd's UK team—product catalogues, sales orders, live inventory, and approval-gated Keshu AI.",
  groups = DEFAULT_GROUPS,
  regionTag = 'UK · GBP',
  year = new Date().getFullYear(),
}: MinimalFooterProps) {
  return (
    <footer className="minimal-footer">
      <div className="container">
        <div className="minimal-footer__top">
          <div className="minimal-footer__brand">
            <div className="minimal-footer__logo-wrap">
              <BrandLogo
                href="#/"
                height="clamp(30px, 3.5vw, 36px)"
                alt={brandName}
                className="minimal-footer__logo"
              />
            </div>
            <p className="minimal-footer__bio">{bio}</p>
          </div>

          <nav className="minimal-footer__links" aria-label="Footer navigation">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="minimal-footer__group-title">{group.title}</h3>
                <ul className="minimal-footer__list">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <a className="minimal-footer__link" href={item.href}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="minimal-footer__bottom">
          <span>
            © {year} {brandName}. Internal use only.
          </span>
          <span className="minimal-footer__region">{regionTag}</span>
        </div>
      </div>
    </footer>
  );
}
