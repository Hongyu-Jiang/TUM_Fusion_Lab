'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// ============================================================================
// Constants
// ============================================================================

const COLORS = {
  text: '#475569',      // slate-600
  accent: '#01adef',    // fusionBlue
} as const;

const FONTS = {
  serif: {
    fontFamily: 'var(--font-instrument-serif)',
    fontStyle: 'italic' as const,
    letterSpacing: '0.05em',
  },
  sans: {
    fontFamily: 'var(--font-space-grotesk)',
    fontWeight: 500,
  },
} as const;

const TIMING = {
  staggerIn: { duration: 0.6, stagger: 0.04 },
  hausIn: { duration: 0.6, stagger: 0.06 },
  hausOut: { duration: 0.6, stagger: 0.03 },
  nexusIn: { duration: 0.9, stagger: 0.06 },
  colorFlash: { duration: 0.3 },
  lightningFill: { duration: 1.0 },
  scalePulse: { duration: 0.3 },
  fadeOut: { duration: 0.6 },
  holdShort: 0.2,
  holdMedium: 0.5,
  holdLong: 0.6,
} as const;

// Lightning bolt SVG path (shared between base and fill layers)
const LIGHTNING_PATH = 'M213.84863,125.45068l-112,120a8.00017,8.00017,0,0,1-13.69336-7.02734l14.666-73.3291L45.19092,143.48291a7.99995,7.99995,0,0,1-3.03955-12.94922l112-120A8.00018,8.00018,0,0,1,167.84473,17.561l-14.666,73.3291,57.63037,21.61132a7.99995,7.99995,0,0,1,3.03955,12.94922Z';

// ============================================================================
// Components
// ============================================================================

interface LoadingScreenProps {
  onComplete?: () => void;
}

/** Renders individual characters wrapped in spans for GSAP animation */
const CharacterSpan = ({
  text,
  className,
  style
}: {
  text: string;
  className: string;
  style: React.CSSProperties;
}) => (
  <span className="inline-flex">
    {text.split('').map((char, i) => (
      <span key={i} className="inline-block overflow-hidden">
        <span className={`${className} inline-block`} style={style}>
          {char}
        </span>
      </span>
    ))}
  </span>
);

/** Lightning icon with animated fill effect */
const LightningIcon = () => (
  <span className="lightning-icon relative inline-block w-[0.8em] h-[1em] ml-1">
    {/* Base layer (gray) */}
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 256 256"
      fill={COLORS.text}
    >
      <path d={LIGHTNING_PATH} />
    </svg>
    {/* Fill layer (blue, animated via clipPath) */}
    <svg
      className="lightning-fill absolute inset-0 w-full h-full"
      viewBox="0 0 256 256"
      fill={COLORS.accent}
    >
      <path d={LIGHTNING_PATH} />
    </svg>
  </span>
);

// ============================================================================
// Main Component
// ============================================================================

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationStarted = useRef(false);

  useEffect(() => {
    const runAnimation = () => {
      if (animationStarted.current) return;
      animationStarted.current = true;
      startAnimation();
    };

    if (document.readyState === 'complete') {
      runAnimation();
    } else {
      window.addEventListener('load', runAnimation);
      const fallbackTimeout = setTimeout(runAnimation, 3000);

      return () => {
        window.removeEventListener('load', runAnimation);
        clearTimeout(fallbackTimeout);
      };
    }
  }, []);

  const startAnimation = () => {
    const container = containerRef.current;
    if (!container) return;

    // Query animated elements
    const hochvolt = container.querySelectorAll('.hochvolt-char');
    const haus = container.querySelectorAll('.haus-char');
    const nexus = container.querySelectorAll('.nexus-char');
    const lightning = container.querySelector('.lightning-icon');
    const lightningFill = container.querySelector('.lightning-fill');

    if (!hochvolt.length || !haus.length || !nexus.length) return;

    // Set initial states
    gsap.set([hochvolt, haus], { yPercent: 100, opacity: 0 });
    gsap.set(nexus, { yPercent: 100, opacity: 0 });
    gsap.set(lightning, { yPercent: 100, opacity: 0 });
    gsap.set(lightningFill, { clipPath: 'inset(100% 0 0 0)' });

    // Build animation timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        onComplete?.();
      },
    });

    tl
      // Phase 1: HOCHVOLT appears
      .to(hochvolt, {
        yPercent: 0,
        opacity: 1,
        ...TIMING.staggerIn,
        ease: 'power4.out',
      })

      // Phase 2: HAUS appears (overlapping)
      .to(haus, {
        yPercent: 0,
        opacity: 1,
        ...TIMING.hausIn,
        ease: 'power4.out',
      }, '-=0.4')

      // Hold: Show "HOCHVOLTHAUS"
      .to({}, { duration: TIMING.holdLong })

      // Phase 3: HAUS exits with rotation
      .to(haus, {
        yPercent: -100,
        opacity: 0,
        rotateZ: 15,
        scale: 0.8,
        ...TIMING.hausOut,
        ease: 'power2.in',
      })

      // Phase 4: NEXUS + Lightning enter
      .to([nexus, lightning], {
        yPercent: 0,
        opacity: 1,
        ...TIMING.nexusIn,
        ease: 'back.out(2)',
      }, '-=0.3')

      // Hold: Pause before color change
      .to({}, { duration: TIMING.holdMedium })

      // Phase 5: Color transition (simultaneous)
      .to(nexus, {
        color: COLORS.accent,
        ...TIMING.colorFlash,
        ease: 'power2.out',
      })
      .to(lightningFill, {
        clipPath: 'inset(0% 0 0 0)',
        ...TIMING.lightningFill,
        ease: 'power2.out',
      }, '<')

      // Phase 6: Scale pulse
      .to([nexus, lightning], {
        scale: 1.05,
        ...TIMING.scalePulse,
        ease: 'power2.out',
      })
      .to([nexus, lightning], {
        scale: 1,
        ...TIMING.scalePulse,
        ease: 'power2.inOut',
      })

      // Hold: Final state
      .to({}, { duration: TIMING.holdShort })

      // Phase 7: Fade out
      .to(container, {
        opacity: 0,
        y: -30,
        ...TIMING.fadeOut,
        ease: 'power2.inOut',
      });
  };

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <div className="text-4xl md:text-6xl lg:text-7xl font-light tracking-normal">
        {/* HOCHVOLT (serif italic) */}
        <CharacterSpan
          text="HOCHVOLT"
          className="hochvolt-char text-slate-600"
          style={FONTS.serif}
        />

        {/* Transition container for HAUS → NEXUS */}
        <span className="relative ml">
          {/* HAUS (positioned absolutely, will animate out) */}
          <span className="inline-flex absolute left-0">
            <CharacterSpan
              text="HAUS"
              className="haus-char text-slate-600"
              style={FONTS.serif}
            />
          </span>

          {/* NEXUS + Lightning (will animate in) */}
          <span className="inline-flex items-center">
            <CharacterSpan
              text="NEXUS"
              className="nexus-char text-slate-600"
              style={FONTS.sans}
            />
            <LightningIcon />
          </span>
        </span>
      </div>
    </div>
  );
}
