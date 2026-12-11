'use client';

import { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '@/lib/basePath';
import FloorPlanViewer from './FloorPlanViewer';
import RenderViewer from './RenderViewer';
import ElevationViewer from './ElevationViewer';

gsap.registerPlugin(ScrollTrigger);

// Dynamically import viewers to avoid SSR issues
const SpeckleViewerBIM = dynamic(() => import('../../common/SpeckleViewerBIM'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-black/5 flex items-center justify-center text-black/40 font-mono">Loading 3D Viewer...</div>
});
const SpeckleViewerPointCloud = dynamic(() => import('../../common/SpeckleViewerPointCloud'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-black/5 flex items-center justify-center text-black/40 font-mono">Loading Point Cloud...</div>
});

// Updated concept cards with real project content (merged 3 & 4)
const CONCEPT_CARDS = [
  {
    id: 1,
    title: 'Entrance & Connection',
    description: 'Two welcoming paths lead visitors from the main facades into one shared entrance. Facing the N-building plaza, this entry point naturally connects campus life to the new HochNexusHaus—making arrival feel intuitive and inviting.',
    image: assetUrl('/assets/image/diagram_1.webp')
  },
  {
    id: 2,
    title: 'Central Courtyard',
    description: 'At the heart of the building, a generous courtyard brings light and openness to every floor. Continuous ramps wrap gently around it, creating a barrier-free path that lets you move freely between levels—no stairs, no interruptions, just an easy flow through the space.',
    image: assetUrl('/assets/image/diagram_2.webp')
  },
  {
    id: 3,
    title: 'Level Usage',
    description: 'A retractable roof tops the courtyard, flooding the interior with natural daylight. Open it up on warm days, close it when the weather turns—this flexible canopy makes the atrium a year-round space for exhibitions, community gatherings, or simply enjoying the outdoors from within.',
    image: assetUrl('/assets/image/diagram_3.webp')
  }
];

// Updated facade systems (merged 3 & 4 into video)
const FACADE_SYSTEMS: { id: number; title: string; description: string; image?: string; video?: string }[] = [
  {
    id: 1,
    title: 'Façade: Upcycled Brick Screens',
    description: 'Every upcycled brick is carefully angled using parametric design to create a beautiful, wave-like shading pattern. The result is a facade that feels both historic and modern—old materials given a completely new expression.',
    image: assetUrl('/assets/image/facade_1.webp')
  },
  {
    id: 2,
    title: 'Perforated Screen',
    description: 'The facade\'s openings are shaped by how sunlight actually hits the building. On the west side, tighter patterns provide shade where it\'s needed most; on the north, wider openings welcome in as much daylight as possible.',
    image: assetUrl('/assets/image/facade_2.webp')
  },
  {
    id: 3,
    title: 'Material Gradient',
    description: 'Using computational design, the facade smoothly transitions from the texture of original historic bricks into contemporary patterned openings—a seamless gradient where old and new meet naturally.',
    video: assetUrl('/assets/image/facade_3.mp4')
  }
];

export default function Vision() {
  const conceptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.concept-card');

      if (cards.length > 0) {
        gsap.fromTo(cards, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: { trigger: conceptRef.current, start: "top 70%" }
        });
      }
    }, conceptRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white">
      {/* Opening Narrative */}
      <div className="bg-white pt-24 md:pt-32 pb-8 md:pb-12">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-base md:text-lg tracking-[0.2em]">OUR DESIGN VISION</span>

            <div className="mt-8 space-y-6 text-black/70 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                Welcome to the design vision for the Hochvolthaus transformation.
                Our approach starts with a simple but powerful idea: nothing goes to waste.
                Every brick carefully removed from the original building becomes the raw
                material for something new.
              </p>
              <p>
                What you&apos;ll discover here is a design that&apos;s parametric, sustainable,
                and deeply connected to the building&apos;s industrial roots.
              </p>
            </div>

            <div className="mt-12 text-black/40 text-base md:text-lg">
              Scroll down to explore the full design
            </div>
          </div>
        </div>
      </div>

      {/* BIM Model Viewer */}
      <div id="design-bim" className="bg-white pb-10">
        <div className="container mx-auto px-6 pb-8">
          <div className="mb-8 font-mono">
            <h2 className="text-sm tracking-[0.2em] text-black/40 uppercase mb-4">Digital Twin</h2>
            <h3 className="text-2xl md:text-3xl font-medium text-black/80">BIM Model</h3>
          </div>
          <div className="w-full h-[80vh] bg-black/5 relative overflow-hidden border border-black/20">
            <SpeckleViewerBIM
              projectId={process.env.NEXT_PUBLIC_SPECKLE_PROJECT_ID || '210fa74947'}
              modelIds={[process.env.NEXT_PUBLIC_SPECKLE_CHECKIN_MODEL_ID || 'f07720ff93']}
              token={process.env.NEXT_PUBLIC_SPECKLE_TOKEN}
              className="w-full h-full"
            />
            <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-mono tracking-wider">
              Hochvolthaus — Proposed Design
            </div>
          </div>
        </div>
      </div>

      {/* Narrative: Point Cloud */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">CAPTURING THE REAL BUILDING</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Great design starts with understanding what&apos;s already there. We used
                laser scanning to capture every detail of the existing building—millions
                of precise points that reveal the surfaces, textures, and imperfections
                that traditional blueprints simply can&apos;t show.
              </p>
              <p>
                By carefully aligning this scan data with our digital model, we created
                a hybrid view where the real building and the proposed design sit side
                by side—so you can see exactly how they come together.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              Laser scan aligned with BIM model
            </div>
          </div>
        </div>
      </div>

      {/* Point Cloud + BIM Viewer */}
      <div id="design-pointcloud" className="bg-white pb-10">
        <div className="container mx-auto px-6 pb-8">
          <div className="mb-8 font-mono">
            <h2 className="text-sm tracking-[0.2em] text-black/40 uppercase mb-4">Scan + Model</h2>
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
              48M scan points + As-Built model
            </div>
          </div>
        </div>
      </div>

      {/* Narrative: Design Strategy */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">HOW WE DESIGNED IT</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Our design comes down to three key ideas: give the facade new life with
                recycled materials, use computational tools to create fresh patterns,
                and open up the interior with a generous atrium. Explore each one in
                the diagrams below.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              Three design concepts to explore
            </div>
          </div>
        </div>
      </div>

      {/* Design Concept — Fix 1: card 3 uses md:aspect-[8/3] to match sibling heights */}
      <div id="design-concept" ref={conceptRef} className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {CONCEPT_CARDS.map((card) => (
            <div key={card.id} className={`concept-card group flex flex-col font-mono ${card.id === 3 ? 'md:col-span-2' : ''}`}>
              <div className={`aspect-[4/3] ${card.id === 3 ? 'md:aspect-[8/3]' : ''} bg-black/5 mb-6 overflow-hidden relative border border-black/20`}>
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
            <span className="text-black/40 text-sm tracking-[0.2em]">FLOOR BY FLOOR</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                The building unfolds across six levels, each with its own character.
                The ground floor opens generously to the street, while upper floors
                step back to create sunny terraces. A central void ties everything
                together visually, keeping each level connected yet comfortably distinct.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              Explore all 6 levels below
            </div>
          </div>
        </div>
      </div>

      <FloorPlanViewer />
      <RenderViewer />

      {/* Narrative: Facade */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">THE NEW FACADE</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                The facade tells a story. Salvaged bricks from the original building are given new purpose, bridging the gap between what was and what&apos;s to come. Three distinct panel types make up the new skin—each one thoughtfully shaped by its orientation, the spaces behind it, and the building&apos;s history.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              Three panel types, one cohesive expression
            </div>
          </div>
        </div>
      </div>

      {/* Facade Systems — Fix 2: video item uses md:aspect-[8/3] to match sibling heights */}
      <div id="design-facade" className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACADE_SYSTEMS.map((facade) => (
            <div key={facade.id} className={`aspect-[4/3] ${facade.video ? 'md:aspect-[8/3] md:col-span-2' : ''} bg-black/5 overflow-hidden relative group border border-black/20`}>
              {facade.video ? (
                <video src={facade.video} autoPlay muted loop playsInline className="w-full h-full object-cover" />
              ) : (
                <img src={facade.image} className="w-full h-full object-cover" alt={facade.title} />
              )}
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

      <ElevationViewer />

      {/* Closing Narrative */}
      <div className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">THE BIGGER PICTURE</span>

            <div className="mt-4 space-y-4 text-black/60 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                From understanding the site to shaping a new design. From laser scans
                to a fully parametric facade. The Hochvolthaus transformation shows
                what&apos;s possible when we treat a building&apos;s heritage not as a limitation,
                but as a foundation to build upon.
              </p>
              <p className="text-fusionBlue">
                Curious to learn more? Ask the building yourself.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              Try our Smart Query to explore further
            </div>
          </div>
        </div>
      </div>

      {/* Simple CLI-styled CTA */}
      <div className="w-full py-20 flex flex-col items-center justify-center bg-white border-t border-black/10">
        <Link href="/" className="group font-mono text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-black/40 block mb-2">Explore</span>
          <div className="flex items-center gap-3">
            <span className="text-3xl md:text-4xl tracking-tight text-black/80 group-hover:text-fusionBlue transition-colors">
              Ask the Building
            </span>
            <ArrowRight className="w-6 h-6 text-black/40 group-hover:text-fusionBlue group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </div>
    </div>
  );
}
