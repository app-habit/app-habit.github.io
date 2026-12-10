import { icons, type IconName } from '../lib/icons';

export default function Icon({ name, size = 20, color = 'currentColor', width = 2 }: { name: IconName; size?: number; color?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}
