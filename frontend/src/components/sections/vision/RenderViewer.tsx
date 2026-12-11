'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '@/lib/basePath';

gsap.registerPlugin(ScrollTrigger);

export default function RenderViewer() {
  const [activeRender, setActiveRender] = useState(1);
  const renderSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": function() {
          ScrollTrigger.create({
            trigger: renderSectionRef.current,
            start: "top top",
            end: "+=250%",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => setActiveRender(Math.min(4, Math.max(1, Math.ceil(self.progress * 4))))
          });
        }
      });
    }, renderSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="design-render" ref={renderSectionRef} className="md:h-screen w-full relative bg-white overflow-hidden border-y border-black/10">
      {/* Render label - Top Left */}
      <div className="relative md:absolute md:top-6 left-6 md:left-24 z-10 font-mono p-4 pb-0 md:p-0">
        <span className="text-black/40 text-xs tracking-[0.2em] block mb-2">// Render</span>
        <h3 className="text-2xl md:text-3xl font-medium text-black/80">[{activeRender}/4]</h3>
        <p className="text-sm text-black/40 mt-1">Scroll to navigate</p>
        {/* Render page buttons */}
        <div className="flex gap-1 mt-3">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setActiveRender(n)}
              className={`w-6 h-6 text-[10px] font-medium transition-all border rounded-sm ${activeRender === n ? 'bg-fusionBlue text-white border-fusionBlue' : 'bg-white/80 text-black/50 border-black/20 hover:border-black/40'}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Render Image */}
      <div className="w-full md:h-full flex items-center justify-center bg-white p-4 md:p-20 relative">
        <div className="relative">
          <img
            key={activeRender}
            src={assetUrl(`/assets/image/render_${activeRender}.webp`)}
            alt={`Render ${activeRender}`}
            className="max-w-full max-h-[calc(100vh-5rem)] object-contain border border-black/20"
          />
          <div className="absolute bottom-6 left-6 font-mono">
            <span className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 text-sm tracking-wider">
              [render_{activeRender}]
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
