'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '@/lib/basePath';

gsap.registerPlugin(ScrollTrigger);

const ELEVATION_SECTIONS = [
  { key: 'elevation_E', label: 'Elevation East' },
  { key: 'elevation_N', label: 'Elevation North' },
  { key: 'elevation_S', label: 'Elevation South' },
  { key: 'elevation_W', label: 'Elevation West' },
  { key: 'section_1', label: 'Section 1' },
  { key: 'section_2', label: 'Section 2' },
];

export default function ElevationViewer() {
  const [activeElevation, setActiveElevation] = useState(1);
  const elevationSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": function() {
          ScrollTrigger.create({
            trigger: elevationSectionRef.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => setActiveElevation(Math.min(ELEVATION_SECTIONS.length, Math.max(1, Math.ceil(self.progress * ELEVATION_SECTIONS.length))))
          });
        }
      });
    }, elevationSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="design-elevation" ref={elevationSectionRef} className="md:h-screen w-full relative bg-white overflow-hidden border-y border-black/10">
      {/* Label - Top Left */}
      <div className="relative md:absolute md:top-6 left-6 md:left-24 z-10 font-mono p-4 pb-0 md:p-0">
        <span className="text-black/40 text-xs tracking-[0.2em] block mb-2">// Elevation + Section</span>
        <h3 className="text-2xl md:text-3xl font-medium text-black/80">[{ELEVATION_SECTIONS[activeElevation - 1].label}]</h3>
        <p className="text-sm text-black/40 mt-1">Scroll to navigate</p>
        {/* Horizontal page buttons */}
        <div className="flex gap-1 mt-3">
          {ELEVATION_SECTIONS.map((item, i) => (
            <button
              key={item.key}
              onClick={() => setActiveElevation(i + 1)}
              className={`px-2 h-6 text-[10px] font-medium transition-all border rounded-sm ${activeElevation === i + 1 ? 'bg-fusionBlue text-white border-fusionBlue' : 'bg-white/80 text-black/50 border-black/20 hover:border-black/40'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Image - Right Aligned */}
      <div className="w-full md:h-full flex items-center justify-center md:items-end md:justify-end bg-white p-4 md:p-20 relative">
        <div className="relative">
          <img
            key={activeElevation}
            src={assetUrl(`/assets/image/${ELEVATION_SECTIONS[activeElevation - 1].key}.webp`)}
            alt={ELEVATION_SECTIONS[activeElevation - 1].label}
            className="max-w-full max-h-[calc(100vh-5rem)] object-contain border border-black/20"
          />
          <div className="absolute bottom-2 right-2 font-mono">
            <span className="bg-black/80 text-white px-3 py-1.5 text-xs tracking-wider">
              {ELEVATION_SECTIONS[activeElevation - 1].label.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
