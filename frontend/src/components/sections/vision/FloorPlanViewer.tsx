'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '@/lib/basePath';

gsap.registerPlugin(ScrollTrigger);

const LEVELS = [
  { key: 'L0', label: 'L0' },
  { key: 'L0M', label: 'L0M' },
  { key: 'L1', label: 'L1' },
  { key: 'L2', label: 'L2' },
  { key: 'L3', label: 'L3' },
  { key: 'L4', label: 'L4' },
];

export default function FloorPlanViewer() {
  const [activeFloor, setActiveFloor] = useState(1);
  const archSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": function() {
          ScrollTrigger.create({
            trigger: archSectionRef.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => setActiveFloor(Math.min(LEVELS.length, Math.max(1, Math.ceil(self.progress * LEVELS.length))))
          });
        }
      });
    }, archSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="design-arch" ref={archSectionRef} className="md:h-screen w-full relative bg-white overflow-hidden border-y border-black/10">
      {/* Level label - Top Left */}
      <div className="relative md:absolute md:top-6 left-6 md:left-24 z-10 font-mono p-4 pb-0 md:p-0">
        <span className="text-black/40 text-xs tracking-[0.2em] block mb-2">// Level</span>
        <h3 className="text-2xl md:text-3xl font-medium text-black/80">[{LEVELS[activeFloor - 1].label}]</h3>
        <p className="text-sm text-black/40 mt-1">Scroll to navigate</p>
        {/* Level switcher buttons */}
        <div className="flex gap-1 mt-3">
          {LEVELS.map((level, i) => (
            <button
              key={level.key}
              onClick={() => setActiveFloor(i + 1)}
              className={`px-2 h-6 text-[10px] font-medium transition-all border rounded-sm ${activeFloor === i + 1 ? 'bg-fusionBlue text-white border-fusionBlue' : 'bg-white/80 text-black/50 border-black/20 hover:border-black/40'}`}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floor Plan - Right Aligned */}
      <div className="w-full md:h-full flex items-center justify-center md:items-end md:justify-end bg-white p-4 md:p-20 relative">
        <div className="relative">
          <img
            key={activeFloor}
            src={assetUrl(`/assets/image/${LEVELS[activeFloor - 1].key}.webp`)}
            alt={`Floor Plan ${LEVELS[activeFloor - 1].label}`}
            className="max-w-full max-h-[calc(100vh-5rem)] object-contain border border-black/20"
          />
          <div className="absolute bottom-2 right-2 font-mono">
            <span className="bg-black/80 text-white px-3 py-1.5 text-xs tracking-wider">FLOOR PLAN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
