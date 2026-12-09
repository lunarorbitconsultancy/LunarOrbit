import { motion, useReducedMotion } from 'framer-motion';

const STAR_NODES = [
  { id: 's1', cx: 68, cy: 84, r: 1.8, delay: 0, fill: '#FFFFFF' },
  { id: 's2', cx: 412, cy: 76, r: 2.2, delay: 0.6, fill: '#159DD1' },
  { id: 's3', cx: 448, cy: 214, r: 1.6, delay: 1.2, fill: '#FFFFFF' },
  { id: 's4', cx: 92, cy: 368, r: 2, delay: 0.9, fill: '#F6B91A' },
  { id: 's5', cx: 382, cy: 388, r: 1.8, delay: 1.5, fill: '#FFFFFF' },
  { id: 's6', cx: 236, cy: 42, r: 1.5, delay: 0.4, fill: '#159DD1' },
  { id: 's7', cx: 52, cy: 232, r: 1.5, delay: 1.8, fill: '#FFFFFF' },
];

/**
 * Lightweight SVG orbital moon & ring composition with reduced-motion support.
 */
export default function OrbitalVisual({ className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto w-full max-w-[300px] select-none sm:max-w-[390px] lg:max-w-[480px] ${className}`.trim()}
    >
      <svg
        viewBox="0 0 500 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-hidden"
      >
        <defs>
          <radialGradient id="lunarSphere" cx="38%" cy="34%" r="65%">
            <stop offset="0%" stopColor="#3B5073" />
            <stop offset="55%" stopColor="#1B2947" />
            <stop offset="100%" stopColor="#071238" />
          </radialGradient>

          <linearGradient id="goldOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6B91A" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F6B91A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#159DD1" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="cyanOrbit" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#159DD1" stopOpacity="0.75" />
            <stop offset="60%" stopColor="#159DD1" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#F6B91A" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Subtle background stars */}
        {STAR_NODES.map((star) =>
          prefersReducedMotion ? (
            <circle
              key={star.id}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill={star.fill}
              opacity="0.65"
            />
          ) : (
            <motion.circle
              key={star.id}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill={star.fill}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                delay: star.delay,
                ease: 'easeInOut',
              }}
            />
          )
        )}

        {/* Outer dashed reference ring */}
        <circle
          cx="250"
          cy="230"
          r="186"
          stroke="#FFFFFF"
          strokeOpacity="0.08"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* Tilted Cyan Orbit Ring (Back Arc) */}
        <ellipse
          cx="250"
          cy="230"
          rx="196"
          ry="74"
          transform="rotate(-22 250 230)"
          stroke="url(#cyanOrbit)"
          strokeWidth="1.5"
        />

        {/* Tilted Golden Orbit Ring */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [0, 3, 0, -3, 0] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '250px 230px' }}
        >
          <ellipse
            cx="250"
            cy="230"
            rx="164"
            ry="58"
            transform="rotate(14 250 230)"
            stroke="url(#goldOrbit)"
            strokeWidth="1.75"
          />
          {/* Gold satellite particle */}
          <circle cx="406" cy="270" r="4.5" fill="#F6B91A" />
        </motion.g>

        {/* Central Abstract Planet / Moon */}
        <circle cx="250" cy="230" r="96" fill="url(#lunarSphere)" />

        {/* Subtle Gold Crescent Rim */}
        <path
          d="M 186 158 A 96 96 0 0 1 334 184"
          stroke="#F6B91A"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Subtle Cyan Inner Arc */}
        <path
          d="M 192 304 A 96 96 0 0 0 326 286"
          stroke="#159DD1"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Minimalist Surface Geometry */}
        <circle
          cx="218"
          cy="202"
          r="14"
          stroke="#FFFFFF"
          strokeOpacity="0.09"
          strokeWidth="1.2"
        />
        <circle
          cx="282"
          cy="258"
          r="22"
          stroke="#FFFFFF"
          strokeOpacity="0.07"
          strokeWidth="1.2"
        />
        <circle cx="268" cy="194" r="6" fill="#FFFFFF" fillOpacity="0.06" />

        {/* Cyan Orbiting Node */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-3, 3, -3] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="114" cy="285" r="5" fill="#159DD1" />
          <circle
            cx="114"
            cy="285"
            r="10"
            stroke="#159DD1"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    </div>
  );
}
