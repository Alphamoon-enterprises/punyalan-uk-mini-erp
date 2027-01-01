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
    title: 'Product',
    items: [
      { label: 'Workspace Sign In', href: '#/auth' },
      { label: 'UI Guidelines', href: '#/design-system' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'Contact', href: 'mailto:hello@example.com' },
      { label: 'Privacy', href: '#/privacy' },
      { label: 'Terms', href: '#/terms' },
    ],
  },
];

export function MinimalFooter({
  brandName = 'Punyalan UK Mini ERP',
  bio = 'A calm, mobile-first ERP built for daily UK operations—bringing invoicing, stock, orders, and role-scoped workflows under one roof.',
  groups = DEFAULT_GROUPS,
  regionTag = 'UK · GBP',
  year = new Date().getFullYear(),
}: MinimalFooterProps) {
  return (
    <footer className="minimal-footer">
      <div className="container">
        <div className="minimal-footer__top">
          <div className="minimal-footer__brand">
            <BrandLogo href="#/" height={24} alt={brandName} />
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
          <span>© {year} {brandName}. All rights reserved.</span>
          <span>{regionTag}</span>
        </div>
      </div>
    </footer>
  );
}
