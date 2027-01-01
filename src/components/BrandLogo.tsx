// src/components/BrandLogo.tsx
import type { CSSProperties } from 'react';

export type BrandLogoTone = 'auto' | 'dark' | 'light' | 'black' | 'invert' | 'none';

export interface BrandLogoProps {
  /** Logo asset path inside /public */
  src?: string;
  alt?: string;
  height?: number | string;
  /** Needed only when mode="mask" to give the masked span an explicit width */
  width?: number | string;
  /**
   * 'auto' follows --logo-filter (charcoal on white/snow, white on purple/charcoal/dark).
   * Use 'none' if the SVG already carries its own colors.
   */
  tone?: BrandLogoTone;
  /** Use 'mask' to tint a transparent monochrome mark to an exact color */
  mode?: 'img' | 'mask';
  maskColor?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

const TONE_FILTER: Record<BrandLogoTone, string> = {
  auto: 'var(--logo-filter)',
  dark: 'var(--logo-filter-dark)',
  black: 'var(--logo-filter-black)',
  invert: 'var(--logo-filter-invert)',
  light: 'var(--logo-filter-white)',
  none: 'none',
};

function toCssLength(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

export function BrandLogo({
  src = '/assets/brand/punyalan-mark.svg',
  alt = 'Punyalan UK Mini ERP',
  height = 28,
  width,
  tone = 'auto',
  mode = 'img',
  maskColor = 'var(--accent-strong)',
  href,
  onClick,
  ariaLabel,
  className = '',
}: BrandLogoProps) {
  const heightValue = toCssLength(height);
  const widthValue = toCssLength(width);

  const mark =
    mode === 'mask' ? (
      <span
        role={href ? undefined : 'img'}
        aria-hidden={href ? true : undefined}
        aria-label={href ? undefined : ariaLabel ?? alt}
        className={`brand-logo brand-logo--mask ${className}`.trim()}
        style={
          {
            display: 'inline-block',
            height: heightValue,
            width: widthValue ?? '128px',
            backgroundColor: maskColor,
            WebkitMaskImage: `url("${src}")`,
            maskImage: `url("${src}")`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'left center',
            maskPosition: 'left center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            flexShrink: 0,
          } satisfies CSSProperties
        }
      />
    ) : (
      <img
        src={src}
        alt={href ? '' : alt}
        decoding="async"
        draggable={false}
        className={`brand-logo ${className}`.trim()}
        style={
          {
            display: 'block',
            height: heightValue,
            width: widthValue ?? 'auto',
            objectFit: 'contain',
            filter: TONE_FILTER[tone],
            userSelect: 'none',
            flexShrink: 0,
          } satisfies CSSProperties
        }
      />
    );

  if (!href) {
    return mark;
  }

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel ?? `${alt} home`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 'var(--radius-sm)',
        width: 'fit-content',
      }}
    >
      {mark}
    </a>
  );
}
