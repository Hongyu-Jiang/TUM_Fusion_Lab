'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '@/lib/basePath';

gsap.registerPlugin(ScrollTrigger);

const GRID_IMAGES = [
  assetUrl('/assets/image/place_1.webp'),
  assetUrl('/assets/image/place_2.webp'),
  assetUrl('/assets/image/place_3.webp'),
  assetUrl('/assets/image/place_4.webp'),
  assetUrl('/assets/image/place_5.webp'),
  assetUrl('/assets/image/place_6.webp'),
  assetUrl('/assets/image/place_7.webp'),
  assetUrl('/assets/image/place_8.webp'),
  assetUrl('/assets/image/place_9.webp'),
  assetUrl('/assets/image/place_10.webp'),
];

const ACTIVITIES = ['Creative Workshop', 'Product Launch', 'Tech Symposium', 'Art Exhibition', 'Team Collaboration', 'Project Demo', 'Design Sprint', 'Community Gathering', 'Music Recording', 'Film Production'];
const USERIDS = ['Innovation Lab', 'Design Studio', 'Tech Team', 'Artist Studio', 'Startup Inc', 'Research Group', 'Media Team', 'Architecture Firm', 'Music Studio', 'Film Collective'];

const generateSpaceData = (i: number) => ({
  id: `HVH-${String(i + 1).padStart(3, '0')}`,
  userId: USERIDS[i % USERIDS.length],
  activity: ACTIVITIES[i % ACTIVITIES.length],
  duration: `${Math.floor(Math.random() * 12) + 1}h`,
  time: `${String(Math.floor(Math.random() * 12) + 8).padStart(2, '0')}:00 - ${String(Math.floor(Math.random() * 12) + 13).padStart(2, '0')}:00`,
  image: GRID_IMAGES[i % GRID_IMAGES.length]
});

export default function SpacesGrid() {
  const spacesContainerRef = useRef<HTMLDivElement>(null);
  const spacesFloatRef = useRef<HTMLDivElement>(null);
  const spacesModalRef = useRef<HTMLDivElement>(null);
  const [selectedSpace, setSelectedSpace] = useState<ReturnType<typeof generateSpaceData> | null>(null);
  const spacesProgressRef = useRef(0);
  const spacesParallaxEnabledRef = useRef(false);
  const spacesFloatAnimationsRef = useRef<gsap.core.Tween[]>([]);
  const spacesRafRef = useRef<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (spacesContainerRef.current && spacesFloatRef.current) {
        const cells = gsap.utils.toArray('.spaces-grid-cell') as HTMLElement[];

        const targets = cells.map(() => ({
          x: gsap.utils.random(-42, 42) + 'vw',
          y: gsap.utils.random(-42, 42) + 'vh',
          scale: gsap.utils.random(0.4, 0.7),
          floatY: gsap.utils.random(-10, 10),
          floatDuration: gsap.utils.random(3, 5)
        }));

        gsap.set(cells, { x: 0, y: 0, scale: 0, opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: spacesContainerRef.current,
            start: 'top top',
            end: '+=400%',
            scrub: 1.5,
            pin: true,
            onUpdate: (self) => {
              spacesProgressRef.current = self.progress;

              if (self.progress > 0.7) {
                if (!spacesParallaxEnabledRef.current) {
                  spacesParallaxEnabledRef.current = true;

                  cells.forEach((cell, i) => {
                    const floatAnim = gsap.to(cell, {
                      y: `+=${targets[i].floatY}`,
                      duration: targets[i].floatDuration,
                      repeat: -1,
                      yoyo: true,
                      ease: "sine.inOut",
                      delay: i * 0.015
                    });
                    spacesFloatAnimationsRef.current.push(floatAnim);
                  });
                }
              } else {
                if (spacesParallaxEnabledRef.current) {
                  spacesParallaxEnabledRef.current = false;
                  spacesFloatAnimationsRef.current.forEach(anim => anim.kill());
                  spacesFloatAnimationsRef.current = [];

                  if (spacesFloatRef.current) {
                    gsap.to(spacesFloatRef.current, {
                      x: 0,
                      y: 0,
                      duration: 0.3,
                      ease: "power2.out"
                    });
                  }
                }
              }
            }
          }
        });

        tl.to('.spaces-center-text', {
          scale: 1.5,
          opacity: 0,
          duration: 0.15,
          ease: 'power2.in',
        }, 0);

        tl.to(cells, {
          x: (i) => targets[i].x,
          y: (i) => targets[i].y,
          scale: (i) => targets[i].scale,
          duration: 0.7,
          ease: 'power2.inOut',
          stagger: { amount: 0.15, from: "center" },
          onUpdate: () => {
            cells.forEach((cell) => {
              cell.setAttribute('data-scale', String(gsap.getProperty(cell, "scale")));
            });
          }
        }, 0);
      }
    }, spacesContainerRef);

    const handleMouseMove = (e: MouseEvent) => {
      if (!spacesParallaxEnabledRef.current || spacesProgressRef.current < 0.7) return;
      if (!spacesFloatRef.current) return;

      if (spacesRafRef.current !== null) {
        cancelAnimationFrame(spacesRafRef.current);
      }

      spacesRafRef.current = requestAnimationFrame(() => {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

        const parallaxStrength = 30;

        gsap.to(spacesFloatRef.current, {
          x: mouseX * parallaxStrength,
          y: mouseY * parallaxStrength,
          duration: 0.5,
          ease: "power2.out",
          overwrite: true
        });

        spacesRafRef.current = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (spacesRafRef.current !== null) {
        cancelAnimationFrame(spacesRafRef.current);
      }
      spacesFloatAnimationsRef.current.forEach(anim => anim.kill());
      spacesFloatAnimationsRef.current = [];
      spacesParallaxEnabledRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  const handleSpaceMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const scale = parseFloat(e.currentTarget.getAttribute('data-scale') || "0.5");
    gsap.to(e.currentTarget, {
      scale: scale * 1.5,
      zIndex: 100,
      duration: 0.3,
      ease: "back.out(1.7)",
      overwrite: 'auto'
    });
  };

  const handleSpaceMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const scale = parseFloat(e.currentTarget.getAttribute('data-scale') || "0.5");
    gsap.to(e.currentTarget, {
      scale: scale,
      zIndex: 1,
      duration: 0.4,
      ease: "power2.out",
      overwrite: 'auto'
    });
  };

  const handleSpaceClick = (i: number) => {
    setSelectedSpace(generateSpaceData(i));
    if (spacesModalRef.current) {
      gsap.fromTo(spacesModalRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );
    }
  };

  const handleCloseSpacesModal = () => {
    if (spacesModalRef.current) {
      gsap.to(spacesModalRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
        ease: "back.in(1.7)",
        onComplete: () => setSelectedSpace(null)
      });
    }
  };

  return (
    <div id="design-spaces" ref={spacesContainerRef} className="relative w-full h-screen overflow-hidden bg-white">
      <div ref={spacesFloatRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {Array.from({ length: 64 }).map((_, i) => (
          <div
            key={i}
            className="spaces-grid-cell absolute top-0 left-0 w-20 h-14 overflow-hidden cursor-pointer will-change-transform border border-black/10"
            onMouseEnter={handleSpaceMouseEnter}
            onMouseLeave={handleSpaceMouseLeave}
            onClick={() => handleSpaceClick(i)}
            data-scale="0.5"
          >
            <img
              src={GRID_IMAGES[i % GRID_IMAGES.length]}
              alt=""
              className="w-full h-full object-cover pointer-events-none"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
        <h2
          className="spaces-center-text text-fusionBlue text-xl md:text-3xl lg:text-4xl font-mono font-medium tracking-wide text-center whitespace-nowrap"
          style={{
            textShadow: '0 0 30px rgba(255,255,255,0.9), 0 0 60px rgba(255,255,255,0.7)'
          }}
        >
          [heritage meets future]
        </h2>
      </div>

      {/* Spaces Modal */}
      {selectedSpace && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={handleCloseSpacesModal}>
          <div ref={spacesModalRef} className="relative w-[90vw] max-w-4xl bg-white overflow-hidden border border-black/20" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={handleCloseSpacesModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-white hover:bg-fusionBlue/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden bg-black/5">
                <img src={selectedSpace.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-fusionBlue text-white px-3 py-1 text-sm font-mono">
                  {selectedSpace.id}
                </div>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-between font-mono">
                <div className="space-y-6">
                  <div>
                    <div className="text-xs text-fusionBlue mb-1">// USER</div>
                    <div className="text-xl font-medium text-black/80">{selectedSpace.userId}</div>
                  </div>

                  <div>
                    <div className="text-xs text-fusionBlue mb-1">// ACTIVITY</div>
                    <div className="text-lg text-black/60">{selectedSpace.activity}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-fusionBlue mb-1">// TIME</div>
                      <div className="text-sm text-black/80">{selectedSpace.time}</div>
                    </div>
                    <div>
                      <div className="text-xs text-fusionBlue mb-1">// DURATION</div>
                      <div className="text-sm text-black/80">{selectedSpace.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-black/10">
                  <div className="text-xs text-black/40">
                    [log] SPACE_USAGE · HOCHVOLTHAUS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
