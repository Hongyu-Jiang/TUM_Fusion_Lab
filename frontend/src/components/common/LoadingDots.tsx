'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface LoadingDotsProps {
  color?: string;
  size?: 'sm' | 'md';
}

/**
 * Shared Loading Dots Component
 * 
 * Reusable animated loading indicator with bouncing dots.
 * Uses GSAP for smooth, consistent animations.
 */
const LoadingDots = ({ color = 'bg-fusionBlue', size = 'sm' }: LoadingDotsProps) => {
  const dot1Ref = useRef<HTMLSpanElement>(null);
  const dot2Ref = useRef<HTMLSpanElement>(null);
  const dot3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dots = [dot1Ref.current, dot2Ref.current, dot3Ref.current].filter(Boolean);
    
    const anims = dots.map((dot, i) => {
      return gsap.to(dot, {
        y: -6,
        duration: 0.4,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: i * 0.15
      });
    });

    return () => {
      anims.forEach(anim => anim.kill());
    };
  }, []);

  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <div className="flex gap-1.5 items-center">
      <span ref={dot1Ref} className={`${dotSize} ${color} rounded-full`} />
      <span ref={dot2Ref} className={`${dotSize} ${color} rounded-full`} />
      <span ref={dot3Ref} className={`${dotSize} ${color} rounded-full`} />
    </div>
  );
};

export default LoadingDots;

