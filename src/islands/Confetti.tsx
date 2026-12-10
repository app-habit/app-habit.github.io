import { useReducedMotion } from 'motion/react';

const COLORS = ['#C6F24E', '#FF6B4A', '#9B5DE5', '#FFB020', '#3BA7F5', '#F15BB5', '#2EC4A0'];

/** One burst; remount (change `key`) to fire again. Renders nothing when motion is reduced. */
export default function Confetti({ count = 42 }: { count?: number }) {
  if (useReducedMotion()) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const reach = 90 + ((i * 53) % 130);
        return (
          <i
            key={i}
            style={{
              background: COLORS[i % COLORS.length],
              '--x': `${Math.cos(angle) * reach}px`,
              '--y': `${Math.sin(angle) * reach - 70}px`,
              '--r': `${(i * 97) % 720}deg`,
              animationDelay: `${(i % 6) * 20}ms`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
