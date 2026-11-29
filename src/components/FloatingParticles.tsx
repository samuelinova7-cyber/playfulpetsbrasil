import type { CSSProperties } from 'react';

interface FloatingParticlesProps {
  /** 'white' for black/dark backgrounds, 'black' for white/light backgrounds */
  color: 'white' | 'black';
  density?: 'normal' | 'compact';
}

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  opacity: number;
}

const PARTICLES: ParticleSpec[] = [
  { left: '5%', top: '82%', size: 4, duration: '9s', delay: '0s', driftX: '18px', opacity: 0.45 },
  { left: '11%', top: '34%', size: 3, duration: '11s', delay: '-3s', driftX: '-14px', opacity: 0.35 },
  { left: '16%', top: '66%', size: 5, duration: '13s', delay: '-6s', driftX: '22px', opacity: 0.4 },
  { left: '22%', top: '22%', size: 3, duration: '10s', delay: '-2s', driftX: '-16px', opacity: 0.35 },
  { left: '27%', top: '88%', size: 4, duration: '12s', delay: '-5s', driftX: '12px', opacity: 0.5 },
  { left: '33%', top: '48%', size: 2.5, duration: '9.5s', delay: '-7s', driftX: '20px', opacity: 0.35 },
  { left: '38%', top: '74%', size: 4.5, duration: '14s', delay: '-4s', driftX: '-20px', opacity: 0.42 },
  { left: '44%', top: '18%', size: 3, duration: '10.5s', delay: '-8s', driftX: '15px', opacity: 0.38 },
  { left: '49%', top: '60%', size: 4, duration: '11.5s', delay: '-1s', driftX: '-12px', opacity: 0.45 },
  { left: '55%', top: '86%', size: 3.5, duration: '12.5s', delay: '-9s', driftX: '24px', opacity: 0.4 },
  { left: '61%', top: '30%', size: 5, duration: '13.5s', delay: '-3.5s', driftX: '-18px', opacity: 0.35 },
  { left: '67%', top: '70%', size: 3, duration: '9s', delay: '-6.5s', driftX: '14px', opacity: 0.48 },
  { left: '72%', top: '42%', size: 4, duration: '11s', delay: '-2.5s', driftX: '-22px', opacity: 0.36 },
  { left: '78%', top: '84%', size: 3.5, duration: '10s', delay: '-5.5s', driftX: '16px', opacity: 0.45 },
  { left: '84%', top: '24%', size: 4.5, duration: '12s', delay: '-7.5s', driftX: '-14px', opacity: 0.4 },
  { left: '89%', top: '62%', size: 3, duration: '10.5s', delay: '-4.5s', driftX: '18px', opacity: 0.42 },
  { left: '94%', top: '78%', size: 4, duration: '13s', delay: '-1.5s', driftX: '-16px', opacity: 0.38 },
  { left: '97%', top: '38%', size: 2.5, duration: '9.5s', delay: '-8.5s', driftX: '12px', opacity: 0.35 },
];

export function FloatingParticles({
  color,
  density = 'normal',
}: FloatingParticlesProps) {
  const items = density === 'compact' ? PARTICLES.slice(0, 10) : PARTICLES;
  const particleBg = color === 'white' ? 'bg-white' : 'bg-[#0B0B0E]';
  const particleShadow =
    color === 'white'
      ? '0 0 8px rgba(255,255,255,0.65)'
      : '0 0 6px rgba(11,11,14,0.22)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {items.map((p, idx) => {
        const style: CSSProperties & {
          '--p-drift-x': string;
          '--p-opacity': number;
        } = {
          left: p.left,
          top: p.top,
          width: `${p.size}px`,
          height: `${p.size}px`,
          animationDuration: p.duration,
          animationDelay: p.delay,
          boxShadow: particleShadow,
          '--p-drift-x': p.driftX,
          '--p-opacity': p.opacity,
        };

        return (
          <span
            key={idx}
            style={style}
            className={`particle-float absolute rounded-full ${particleBg}`}
          />
        );
      })}
    </div>
  );
}
