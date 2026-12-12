import { motion, useReducedMotion } from 'motion/react';

export function LightningBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Focused golden storm-cloud bloom behind hero crest */}
      <div
        className="animate-aura-breathe absolute -top-16 right-[4%] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(250,204,21,0.18) 0%, rgba(245,158,11,0.06) 45%, transparent 72%)'
        }}
      />

      {/* Crisp forked thunderbolt SVG striking on initial load */}
      <motion.svg
        viewBox="0 0 1440 680"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        initial={prefersReducedMotion ? { opacity: 0.25 } : { opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.25 }
            : { opacity: [0, 0.92, 0.22, 0.65, 0.28] }
        }
        transition={{ duration: 1.15, ease: 'easeOut' }}
      >
        <defs>
          <linearGradient id="heroStrikeMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
            <stop offset="45%" stopColor="#FDE047" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroStrikeBranch" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M1190 -20 L1035 125 L1085 138 L925 310 L975 322 L820 515"
          stroke="url(#heroStrikeMain)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-soft"
        />
        <path
          d="M1035 125 L950 185 L978 194 L895 275"
          stroke="url(#heroStrikeBranch)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M80 560 L195 455 L170 444 L290 350"
          stroke="url(#heroStrikeBranch)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-soft"
        />
      </motion.svg>
    </div>
  );
}
