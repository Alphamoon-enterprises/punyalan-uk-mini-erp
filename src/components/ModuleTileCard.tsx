import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ModuleTileCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  variant?: 'default' | 'tinted' | 'dark' | 'glow';
  onClick?: () => void;
}

export const ModuleTileCard: React.FC<ModuleTileCardProps> = ({
  title,
  description,
  icon,
  variant = 'default',
  onClick,
}) => (
  <article
    className={`pnl-tile-card pnl-tile-card--${variant}`}
    onClick={onClick}
    style={{ cursor: onClick ? 'pointer' : 'default' }}
  >
    <div className="pnl-tile-top">
      <div>
        <h3 className="pnl-tile-title">{title}</h3>
        <p className="pnl-tile-copy">{description}</p>
      </div>
      <span aria-hidden="true">{icon}</span>
    </div>

    <div className="pnl-tile-footer">
      <ArrowRight size={18} />
    </div>

    <svg className="pnl-tile-art" viewBox="0 0 140 100" aria-hidden="true">
      <circle cx="105" cy="76" r="34" fill="rgba(74, 53, 128, 0.14)" />
      <rect x="52" y="54" width="44" height="44" rx="12" fill="rgba(35, 32, 42, 0.08)" />
    </svg>
  </article>
);
