import { useReducedMotion } from 'motion/react';

const AMBIENT_SPARKS = [
  { id: 1, top: '12%', left: '10%', delay: '0s', size: 'w-1 h-1' },
  { id: 2, top: '28%', left: '84%', delay: '1.3s', size: 'w-1.5 h-1.5' },
  { id: 3, top: '44%', left: '18%', delay: '2.5s', size: 'w-1 h-1' },
  { id: 4, top: '58%', left: '91%', delay: '0.7s', size: 'w-1 h-1' },
  { id: 5, top: '74%', left: '14%', delay: '1.9s', size: 'w-1.5 h-1.5' },
  { id: 6, top: '86%', left: '78%', delay: '3.1s', size: 'w-1 h-1' }
];

export function AtmosphericBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060509]"
    >
      {/* Multi-stop midnight storm gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 55% at 75% 10%, rgba(245, 158, 11, 0.11) 0%, rgba(30, 27, 46, 0.22) 38%, transparent 72%), radial-gradient(ellipse 70% 50% at 15% 65%, rgba(250, 204, 21, 0.06) 0%, rgba(18, 16, 28, 0.25) 45%, transparent 75%), radial-gradient(ellipse 80% 50% at 80% 90%, rgba(245, 158, 11, 0.08) 0%, transparent 68%)'
        }}
      />

      {/* Masked Uroko triangle lattice fading gracefully toward viewport edges */}
      <div className="bg-uroko-pattern mask-radial-fade absolute inset-0 opacity-85" />

      {/* Subtle diagonal storm-rain streaks */}
      <div className="bg-storm-streaks absolute inset-0 opacity-70" />

      {/* Distant architectural lightning horizon veins */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="globalVeinA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
            <stop offset="50%" stopColor="#FACC15" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 340 L190 270 L165 292 L355 210"
          stroke="url(#globalVeinA)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M1120 690 L1270 605 L1245 628 L1470 530"
          stroke="url(#globalVeinA)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {/* Sparse golden ambient sparks */}
      {!prefersReducedMotion &&
        AMBIENT_SPARKS.map((spark) => (
          <span
            key={spark.id}
            style={{ top: spark.top, left: spark.left, animationDelay: spark.delay }}
            className={`animate-spark absolute rounded-full bg-amber-300/75 shadow-[0_0_8px_rgba(250,204,21,0.65)] ${spark.size}`}
          />
        ))}
    </div>
  );
}
