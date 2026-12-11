'use client';

import { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';

// Dynamically import VCMapViewer to avoid SSR issues
const VCMapViewer = dynamic(() => import('../common/VCMapViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-black/5 flex items-center justify-center">
      <div className="text-black/40 font-mono">Loading Map...</div>
    </div>
  )
});

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_ITEMS = [
  {
    title: "Conception",
    desc: "Architects Werner Eichberg and Franz Hart draft plans for a specialized research facility—non-conductive masonry walls designed to contain high-voltage experiments safely.",
    year: "1957",
    image: "/assets/image/intro_1.webp"
  },
  {
    title: "Realization",
    desc: "Construction completes on Theresienstraße. The building emerges as a stark brick volume, its form dictated purely by function: a tall experimental hall flanked by compact office wings.",
    year: "1963",
    image: "/assets/image/intro_2.webp"
  },
  {
    title: "Present Day",
    desc: "Six decades on, the Hochvolthaus continues to serve TUM's High Voltage Engineering department—a testament to its robust design, yet increasingly underutilized.",
    year: "NOW",
    image: "/assets/image/intro_3.webp"
  }
];

// Detail cards data (for pinned scroll section)
const DETAIL_CARDS = [
  {
    title: "Strategic Position",
    desc: "Situated at the corner of Theresienstraße and Luisenstraße, the building occupies prime real estate within Munich's university district—high pedestrian traffic, excellent transit access, and direct visibility from major thoroughfares.",
    year: "01",
    image: "/assets/image/intro_4.webp"
  },
  {
    title: "Campus Integration",
    desc: "Embedded within TUM's northern campus cluster, the Hochvolthaus neighbors lecture halls, research institutes, and student facilities. Its position offers natural synergy with academic life.",
    year: "02",
    image: "/assets/image/intro_5.webp"
  },
  {
    title: "Spatial Potential",
    desc: "The original high-voltage hall rises over 15 meters—a generous vertical volume now largely dormant. This industrial-scale void presents rare opportunity for adaptive reuse and programmatic reinvention.",
    year: "03",
    image: "/assets/image/intro_6.webp"
  }
];

const Context = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const detailSectionRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const scrollHintRef = useRef<SVGSVGElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // Store infinite animations for cleanup
  const infiniteAnimsRef = useRef<gsap.core.Tween[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GSAP bounce animation for arrow
      if (arrowRef.current) {
        const anim1 = gsap.to(arrowRef.current, {
          y: 6,
          duration: 0.6,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });
        infiniteAnimsRef.current.push(anim1);
      }

      // GSAP pulse animation for scroll hint (replacing animate-pulse)
      if (scrollHintRef.current) {
        const anim2 = gsap.to(scrollHintRef.current, {
          opacity: 0.5,
          scale: 1.1,
          duration: 1,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });
        infiniteAnimsRef.current.push(anim2);
      }

      // Horizontal timeline scroll animation - FAST
      if (timelineRef.current) {
        const track = timelineRef.current.querySelector('.timeline-track') as HTMLElement;
        if (track) {
          const scrollDistance = track.scrollWidth - window.innerWidth;
          gsap.to(track, {
            x: -scrollDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top top',
              end: () => `+=${scrollDistance * 0.5}`,  // 2x faster scroll
              pin: true,
              scrub: 0.3,  // Faster response
              anticipatePin: 1
            }
          });
        }
      }

      // Detail section - pinned scroll with image switching
      if (detailSectionRef.current) {
        ScrollTrigger.create({
          trigger: detailSectionRef.current,
          start: 'top top',
          end: `+=${DETAIL_CARDS.length * 100}%`,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const newIndex = Math.min(
              DETAIL_CARDS.length - 1,
              Math.floor(self.progress * DETAIL_CARDS.length)
            );
            setActiveIndex(newIndex);
          }
        });
      }
    }, containerRef);

    return () => {
      // Kill all infinite animations
      infiniteAnimsRef.current.forEach(anim => anim.kill());
      infiniteAnimsRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-white text-black/80">
      {/* GIS Context Map - Now at top */}
      <div id="intro-gis" className="bg-white pt-8 pb-20">
        <div className="container mx-auto px-6">
          <div className="mb-8 font-mono">
            <h2 className="text-sm tracking-[0.2em] text-black/40 uppercase mb-4">// Geospatial Data</h2>
            <h3 className="text-2xl md:text-3xl font-medium text-black/80">Urban Context Map</h3>
          </div>
          <div className="w-full h-[80vh] bg-black/5 relative overflow-hidden border border-black/20">
            <VCMapViewer />
          </div>
        </div>
      </div>

      {/* Narrative: History Introduction */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// TEMPORAL RECORD</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                Buildings encode time. The Hochvolthaus emerged from post-war Munich—
                an era of reconstruction when the city rebuilt not only its infrastructure,
                but its scientific ambition. What follows traces that arc: from initial
                sketches to present condition.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [timeline.load() — 3 records found]
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Fast-Scroll Timeline */}
      <div ref={timelineRef} id="intro-timeline" className="h-screen bg-white overflow-hidden relative">
        {/* Timeline line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-black/10 via-fusionBlue to-black/10 z-10" />

        {/* Horizontal scroll container - faster with shorter width */}
        <div className="timeline-track absolute top-0 left-0 h-full flex items-center" style={{ width: '250vw' }}>

          {/* Timeline items */}
          {TIMELINE_ITEMS.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[70vw] h-full flex items-center px-8 md:px-16"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full">
                {/* Image */}
                <div className="w-full md:w-1/2 aspect-[4/3] overflow-hidden border border-black/20">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 text-center md:text-left font-mono">
                  {/* Year */}
                  <span className="block text-fusionBlue text-4xl md:text-6xl lg:text-7xl font-medium mb-2 tracking-[0.05em]">
                    [{item.year}]
                  </span>
                  {/* Title */}
                  <h3 className="text-black/80 text-2xl md:text-3xl font-medium mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  {/* Description */}
                  <p className="text-black/50 text-base md:text-lg leading-relaxed">
                    {item.desc}
                  </p>
                  {/* Dot indicator */}
                  <div className="mt-6 w-2 h-2 bg-fusionBlue mx-auto md:mx-0" />
                </div>
              </div>
            </div>
          ))}

          {/* WHAT'S NEXT section */}
          <div className="flex-shrink-0 w-[40vw] h-full flex items-center justify-center px-8">
            <div className="text-center font-mono">
              <span className="block text-fusionBlue text-3xl md:text-5xl lg:text-6xl font-medium tracking-[0.05em]">
                [WHAT&apos;S NEXT?]
              </span>
              <p className="text-black/40 text-base md:text-lg mt-4">
                // the journey continues...
              </p>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-black/40 text-sm font-mono flex items-center gap-2">
          <span>Scroll to explore</span>
          <svg ref={scrollHintRef} className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Narrative: Spatial Analysis */}
      <div className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// SPATIAL ANALYSIS</span>

            <div className="mt-4 space-y-4 text-black/60 text-lg md:text-xl leading-relaxed max-w-4xl">
              <p>
                History establishes context; analysis reveals opportunity. We now examine
                the building through three lenses: its urban position, its relationship
                to the surrounding campus, and the dormant volumes within.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [analysis.run() — 3 parameters queued]
            </div>
          </div>
        </div>
      </div>

      {/* Detail Cards Section - Pinned scroll with image switching */}
      <div
        ref={detailSectionRef}
        className="h-screen flex items-center overflow-hidden relative bg-white"
      >
        {/* Left Panel - Content */}
        <div className="w-full md:w-2/5 h-full relative bg-white z-10 flex items-center">
          <div className="relative w-full max-w-lg px-8 md:px-12">
            {/* Section Label */}
            <div className="absolute -top-20 left-8 md:left-12">
              <span className="text-xs font-mono tracking-[0.2em] text-fusionBlue uppercase">Features</span>
            </div>

            {/* Progress Indicator */}
            <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              {DETAIL_CARDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === i
                      ? 'bg-fusionBlue scale-125 ring-4 ring-fusionBlue/20'
                      : 'bg-black/20 hover:bg-black/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Content Cards - Stacked with crossfade */}
            <div className="relative h-48 font-mono">
              {DETAIL_CARDS.map((item, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    activeIndex === i
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <span className="inline-block text-5xl md:text-6xl font-bold text-fusionBlue/20 mb-2">{item.year}</span>
                  <h4 className="text-xl md:text-2xl font-medium text-black/80 mb-4">{item.title}</h4>
                  <div className="w-8 h-px bg-fusionBlue mb-5" />
                  <p className="text-black/60 text-sm md:text-base leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Navigation hint */}
            <div className="mt-12 text-xs text-black/40 font-mono flex items-center gap-2">
              <ArrowDown ref={arrowRef} size={14} />
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>

        {/* Right Panel - Images (4:3 aspect ratio) */}
        <div className="hidden md:flex w-3/5 h-full items-center justify-center bg-white">
          <div className="relative w-full aspect-[4/3] max-h-[75vh] overflow-hidden border border-black/20">
            {DETAIL_CARDS.map((item, i) => (
              <div
                key={i}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-transform ${
                  activeIndex === i
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />

                {/* Image label */}
                <div className="absolute bottom-4 right-4 text-right">
                  <span className="inline-block px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-mono tracking-wider">
                    [{item.year}] {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Context;
