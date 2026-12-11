'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Spaces Grid Data (moved from Homepage)
const GRID_IMAGES = [
  '/assets/image/place_1.webp',
  '/assets/image/place_2.webp',
  '/assets/image/place_3.webp',
  '/assets/image/place_4.webp',
  '/assets/image/place_5.webp',
  '/assets/image/place_6.webp',
  '/assets/image/place_7.webp',
  '/assets/image/place_8.webp',
  '/assets/image/place_9.webp',
  '/assets/image/place_10.webp'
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

// Dynamically import viewers to avoid SSR issues
const IFCViewer = dynamic(() => import('../common/IFCViewer'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-black/5 flex items-center justify-center text-black/40 font-mono">Loading 3D Viewer...</div>
});
const SpeckleViewerPointCloud = dynamic(() => import('../common/SpeckleViewerPointCloud'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-black/5 flex items-center justify-center text-black/40 font-mono">Loading Point Cloud...</div>
});

// Updated concept cards with real project content
const CONCEPT_CARDS = [
  {
    id: 1,
    title: 'Brick Recycling',
    description: 'The original facade bricks are carefully deconstructed and catalogued. Each brick carries six decades of Munich weather—patina preserved, material reborn.',
    image: '/assets/image/diagram_1.webp'
  },
  {
    id: 2,
    title: 'Parametric Facade',
    description: 'Generative algorithms redistribute salvaged bricks into a new pattern—optimizing thermal mass, daylight penetration, and visual rhythm through computational design.',
    image: '/assets/image/diagram_2.webp'
  },
  {
    id: 3,
    title: 'Central Atrium',
    description: 'The former high-voltage chamber transforms into a dramatic interior courtyard. 15 meters of vertical void becomes the social heart of the building.',
    image: '/assets/image/diagram_3.webp'
  },
  {
    id: 4,
    title: 'Adaptive Program',
    description: 'Flexible floor plates accommodate shifting uses: co-working today, exhibition tomorrow. Infrastructure supports change; architecture enables possibility.',
    image: '/assets/image/diagram_4.webp'
  }
];

// Updated facade systems
const FACADE_SYSTEMS = [
  {
    id: 1,
    title: 'Heritage Pattern',
    description: 'Original brick bond preserved in key zones, maintaining visual continuity with campus context.',
    image: '/assets/image/facade_1.webp'
  },
  {
    id: 2,
    title: 'Perforated Screen',
    description: 'Parametric openings calibrated to solar exposure—dense on west, porous on north.',
    image: '/assets/image/facade_2.webp'
  },
  {
    id: 3,
    title: 'Material Gradient',
    description: 'Transition zones blend old and new—salvaged brick fading into contemporary intervention.',
    image: '/assets/image/facade_3.webp'
  },
  {
    id: 4,
    title: 'Glazed Insertions',
    description: 'Strategic voids puncture the mass, framing campus views and flooding interiors with light.',
    image: '/assets/image/facade_4.webp'
  }
];

const BuildingModel = ({ activeFloor }: { activeFloor: number }) => (
  <group position={[0, -2, 0]}>
    {[0, 1, 2, 3, 4, 5].map((floorIndex) => (
      <group key={floorIndex} position={[0, floorIndex * 0.8, 0]}>
        <mesh>
          <boxGeometry args={[3, 0.6, 3]} />
          <meshStandardMaterial
            color={activeFloor === floorIndex + 1 ? '#01adef' : '#cbd5e1'}
            transparent
            opacity={activeFloor === floorIndex + 1 ? 1 : 0.6}
          />
        </mesh>
        <Text position={[1.6, 0, 1.6]} fontSize={0.3} color={activeFloor === floorIndex + 1 ? '#01adef' : 'gray'}>
          F{floorIndex + 1}
        </Text>
      </group>
    ))}
  </group>
);

const Vision = () => {
  const [activeFloor, setActiveFloor] = useState(1);
  const archSectionRef = useRef<HTMLDivElement>(null);
  const conceptRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Spaces grid state and refs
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
      const cards = gsap.utils.toArray('.concept-card');

      if (cards.length > 0) {
        gsap.fromTo(cards, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: { trigger: conceptRef.current, start: "top 70%" }
        });
      }

      ScrollTrigger.create({
        trigger: archSectionRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => setActiveFloor(Math.min(6, Math.max(1, Math.ceil(self.progress * 6))))
      });

      // Spaces grid animation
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
    }, containerRef);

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
    <div ref={containerRef} className="bg-white">
      {/* Opening Narrative */}
      <div className="bg-white pt-24 md:pt-32 pb-8 md:pb-12">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-base md:text-lg tracking-[0.2em]">// DESIGN PROPOSAL</span>

            <div className="mt-8 space-y-6 text-black/70 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                Context understood. Now we intervene. The Hochvolthaus transformation
                begins with a radical premise: nothing is waste. Every brick removed
                becomes material for reinvention.
              </p>
              <p>
                What follows is a design system—parametric, sustainable, and deeply
                rooted in the building&apos;s industrial heritage.
              </p>
            </div>

            <div className="mt-12 text-black/40 text-base md:text-lg">
              [vision.init() — design parameters loaded]
            </div>
          </div>
        </div>
      </div>

      {/* BIM Model Viewer */}
      <div id="design-bim" className="bg-white pb-10">
        <div className="container mx-auto px-6 pb-8">
          <div className="mb-8 font-mono">
            <h2 className="text-sm tracking-[0.2em] text-black/40 uppercase mb-4">// Digital Twin</h2>
            <h3 className="text-2xl md:text-3xl font-medium text-black/80">BIM Model</h3>
          </div>
          <div className="w-full h-[80vh] bg-black/5 relative overflow-hidden border border-black/20">
            <IFCViewer className="w-full h-full" />
            <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-mono tracking-wider">
              [model] Hochvolthaus_Proposed.ifc
            </div>
          </div>
        </div>
      </div>

      {/* Narrative: Point Cloud */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// REALITY CAPTURE</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Design requires truth. We captured the existing building through
                terrestrial laser scanning—millions of points encoding every surface
                deviation, every crack, every imperfection that blueprints omit.
              </p>
              <p>
                Aligning scan data to the BIM model required automated registration:
                RANSAC for global correspondence, ICP for local refinement. The result
                is a hybrid model where measured reality meets design intent.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [registration.execute() — RANSAC + ICP alignment complete]
            </div>
          </div>
        </div>
      </div>

      {/* Point Cloud + BIM Viewer */}
      <div id="design-pointcloud" className="bg-white pb-10">
        <div className="container mx-auto px-6 pb-8">
          <div className="mb-8 font-mono">
            <h2 className="text-sm tracking-[0.2em] text-black/40 uppercase mb-4">// Scan + Model</h2>
            <h3 className="text-2xl md:text-3xl font-medium text-black/80">Point Cloud Overlay</h3>
          </div>
          <div className="w-full h-[80vh] bg-black/5 relative overflow-hidden border border-black/20">
            <SpeckleViewerPointCloud
              projectId={process.env.NEXT_PUBLIC_SPECKLE_PROJECT_ID || '210fa74947'}
              modelIds={(process.env.NEXT_PUBLIC_SPECKLE_MODEL_IDS || '0cf496f8cf,92ade5cdbe').split(',')}
              token={process.env.NEXT_PUBLIC_SPECKLE_TOKEN}
              className="w-full h-full"
            />
            <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-mono tracking-wider">
              [scan] 48M points + As-Built model
            </div>
          </div>
        </div>
      </div>

      {/* Narrative: Design Strategy */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// DESIGN STRATEGY</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Four moves define the intervention: recycle the facade, compute new patterns,
                carve the atrium, enable adaptation. Each diagram below unpacks one layer
                of the design logic.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [strategy.parse() — 4 modules loaded]
            </div>
          </div>
        </div>
      </div>

      {/* Design Concept */}
      <div id="design-concept" ref={conceptRef} className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {CONCEPT_CARDS.map((card) => (
            <div key={card.id} className="concept-card group flex flex-col font-mono">
              <div className="aspect-[4/3] bg-black/5 mb-6 overflow-hidden relative border border-black/20">
                <img src={card.image} className="w-full h-full object-cover" alt={card.title} />
              </div>
              <div>
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-sm text-fusionBlue">[0{card.id}]</span>
                  <h4 className="text-xl font-medium text-black/80">{card.title}</h4>
                </div>
                <p className="text-black/50 text-sm leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative: Floor Plans */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// FLOOR PLANS</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Six levels, each with distinct character. Ground floor opens to the street;
                upper floors step back to create terraces. The central void connects all
                levels visually while maintaining acoustic separation.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [plans.load() — 6 levels indexed]
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Design - Floor Plan */}
      <div id="design-arch" ref={archSectionRef} className="h-screen w-full flex bg-white overflow-hidden border-y border-black/10">
        <div className="w-1/3 h-full relative border-r border-black/20 bg-white">
          <div className="absolute top-6 left-6 z-10 font-mono">
            <span className="text-black/40 text-xs tracking-[0.2em] block mb-2">// Level</span>
            <h3 className="text-3xl font-medium text-black/80">[F{activeFloor}]</h3>
            <p className="text-sm text-black/40 mt-1">Scroll to navigate</p>
          </div>

          <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2 font-mono">
            {[6, 5, 4, 3, 2, 1].map(f => (
              <button
                key={f}
                onClick={() => setActiveFloor(f)}
                className={`w-8 h-8 text-xs font-medium transition-all border ${activeFloor === f ? 'bg-fusionBlue text-white border-fusionBlue' : 'bg-white text-black/50 border-black/20 hover:border-black/40'}`}
              >
                {f}
              </button>
            ))}
          </div>

          <Canvas camera={{ position: [5, 5, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <BuildingModel activeFloor={activeFloor} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </div>

        <div className="w-2/3 h-full flex items-center justify-center bg-white p-10 relative">
          <div className="absolute top-6 right-6 font-mono">
            <span className="bg-black/80 text-white px-3 py-1.5 text-xs tracking-wider">FLOOR PLAN</span>
          </div>
          <img
            key={activeFloor}
            src={`/assets/image/plan_${activeFloor - 1}.webp`}
            alt={`Floor Plan ${activeFloor}`}
            className="max-w-full max-h-full object-contain border border-black/20"
          />
        </div>
      </div>

      {/* Spaces Grid Animation */}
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

      {/* Full Render */}
      <div id="design-render" className="h-screen w-full flex items-center justify-center bg-white">
        <div className="container mx-auto px-6 h-[90%]">
          <div className="w-full h-full relative overflow-hidden border border-black/20">
            <img src="/assets/image/render.webp" alt="Render" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-mono">
              <span className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 text-sm tracking-wider">
                [render] Exterior Perspective
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative: Facade */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// FACADE SYSTEM</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                The facade is not merely envelope—it is argument. Salvaged brick becomes
                the medium through which we negotiate between preservation and progress.
                Four panel types compose the new skin, each responding to orientation,
                program, and memory.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [facade.generate() — 4 panel types defined]
            </div>
          </div>
        </div>
      </div>

      {/* Facade Systems */}
      <div id="design-facade" className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACADE_SYSTEMS.map((facade) => (
            <div key={facade.id} className="aspect-[4/3] bg-black/5 overflow-hidden relative group border border-black/20">
              <img src={facade.image} className="w-full h-full object-cover" alt={facade.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div className="font-mono text-white">
                  <p className="text-lg font-medium mb-1">[0{facade.id}] {facade.title}</p>
                  <p className="text-sm text-white/80">{facade.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Closing Narrative */}
      <div className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// VISION.COMPLETE</span>

            <div className="mt-4 space-y-4 text-black/60 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                From site analysis to design synthesis. From point cloud to parametric facade.
                The Hochvolthaus transformation demonstrates what becomes possible when
                heritage is treated not as constraint, but as resource.
              </p>
              <p className="text-fusionBlue">
                Got questions? Ask the building.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [vision.export() — ready for query.init()]
            </div>
          </div>
        </div>
      </div>

      {/* Simple CLI-styled CTA */}
      <div className="w-full py-20 flex flex-col items-center justify-center bg-white border-t border-black/10">
        <Link href="/" className="group font-mono text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-black/40 block mb-2">Interact</span>
          <div className="flex items-center gap-3">
            <span className="text-black/60">{'>'}</span>
            <span className="text-3xl md:text-4xl tracking-tight text-black/80 group-hover:text-fusionBlue transition-colors">
              Smart Query
            </span>
            <ArrowRight className="w-6 h-6 text-black/40 group-hover:text-fusionBlue group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Vision;
