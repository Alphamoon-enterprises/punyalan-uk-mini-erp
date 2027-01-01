type BrandLogoProps = {
  href: string;
  height: string;
  alt: string;
};

export function BrandLogo({ href, height, alt }: BrandLogoProps) {
  return (
    <a
      href={href}
      aria-label={alt}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        color: 'inherit',
        fontWeight: 800,
        fontSize: '1.1rem',
        height,
      }}
    >
      {alt}
    </a>
  );
}
