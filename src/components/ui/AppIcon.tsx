import {
  ArrowRight,
  Check,
  CircleHelp,
  Fingerprint,
  LockKeyhole,
  Mail,
  Moon,
  ShieldCheck,
  Shapes,
  Sparkles,
  Sun,
  X,
  type LucideIcon,
} from 'lucide-react';

const iconRegistry = {
  'arrow-right': ArrowRight,
  check: Check,
  'circle-help': CircleHelp,
  fingerprint: Fingerprint,
  'lock-keyhole': LockKeyhole,
  mail: Mail,
  moon: Moon,
  'shield-check': ShieldCheck,
  shapes: Shapes,
  sparkles: Sparkles,
  sun: Sun,
  x: X,
} satisfies Record<string, LucideIcon>;

export type AppIconName = keyof typeof iconRegistry;
export type AppIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizeMap: Record<AppIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

type AppIconProps = {
  name: AppIconName;
  size?: AppIconSize;
  className?: string;
  decorative?: boolean;
};

export function AppIcon({
  name,
  size = 'md',
  className,
  decorative = true,
}: AppIconProps) {
  const Icon = iconRegistry[name];

  return (
    <Icon
      size={sizeMap[size]}
      strokeWidth={1.5}
      absoluteStrokeWidth
      className={className}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    />
  );
}
