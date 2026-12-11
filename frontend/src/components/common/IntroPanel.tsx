'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { assetUrl } from '@/lib/basePath';

const TEAM_MEMBERS = [
  {
    name: "Mohamed Ali",
    role: "Point Cloud & IFC Viewer Developer",
    image: assetUrl("/assets/image/team_1.webp")
  },
  {
    name: "Omar Haddadin",
    role: "Architect & BIM Engineer",
    image: assetUrl("/assets/image/team_2.webp")
  },
  {
    name: "Meng-Ju Hsieh",
    role: "Backend & AI Engineer",
    image: assetUrl("/assets/image/team_3.webp")
  },
  {
    name: "Hongyu Jiang",
    role: "GIS & AI Engineer",
    image: assetUrl("/assets/image/team_4.webp")
  },
  {
    name: "Pei-Ling Song",
    role: "Frontend & AI Engineer",
    image: assetUrl("/assets/image/team_5.webp")
  }
];

interface IntroPanelProps {
  onClose: () => void;
}

export default function IntroPanel({ onClose }: IntroPanelProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    const tl = gsap.timeline();

    gsap.set(backdropRef.current, { opacity: 0 });
    gsap.set(panelRef.current, { opacity: 0, scale: 0.95, y: 20 });
    gsap.set(contentRef.current?.children || [], { opacity: 0, y: 20 });

    tl.to(backdropRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    })
    .to(panelRef.current, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3')
    .to(contentRef.current?.children || [], {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.3');
  }, []);

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: onClose
    });

    tl.to(contentRef.current?.children || [], {
      opacity: 0,
      y: -10,
      duration: 0.3,
      stagger: 0.05,
      ease: 'power2.in'
    })
    .to(panelRef.current, {
      opacity: 0,
      scale: 0.95,
      y: -20,
      duration: 0.4,
      ease: 'power2.in'
    }, '-=0.2')
    .to(backdropRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in'
    }, '-=0.2');
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[90] flex items-center justify-center cursor-pointer"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
      onClick={handleClose}
    >
      <div
        ref={panelRef}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-12 max-w-3xl mx-4 shadow-2xl max-h-[85vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        onClick={(e) => e.stopPropagation()}
      >
        <div ref={contentRef} className="text-left space-y-8">
          {/* Section Tag */}
          <div>
            <span className="inline-flex items-center text-white/40 text-xs tracking-[0.25em] uppercase font-light">
              <span className="text-lg mr-2">{'{'}</span>
              Welcome
              <span className="text-lg ml-2">{'}'}</span>
            </span>
          </div>

          {/* Title */}
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tight">
            HOCHVOLT<span className="text-[#01adef] ">NEXUS</span>
          </h1>

          {/* Main Statement */}
          <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-light leading-relaxed">
            Through an interactive <span className="text-[#01adef]">Digital Twin</span> interface,
            we transform a historic landmark into a <span className="italic">living ecosystem</span>:
            explore spaces and query the building <span className="text-[#01adef]">like never before.</span>
          </p>

          {/* Description */}
          <div className="text-white/70 text-base md:text-lg font-light leading-relaxed space-y-4">
            <p>
              Behind the scenes, the system connects {' '}
              <span className="text-[#01adef]">building information models</span>, {' '}
              <span className="text-[#01adef]">geospatial data</span>, and {' '}
              <span className="text-[#01adef]">document knowledge</span> into one searchable interface.
            </p>
            <p>
              This means you can ask questions that span across the building&apos;s {' '}
              <span className="italic">spaces</span>, its {' '}
              <span className="italic">surroundings</span>, and its design history—and get {' '}
              <span className="text-[#01adef]">meaningful, context-aware answers</span>.
            </p>
          </div>

          {/* Architecture Flowchart */}
          <div className="flex justify-center">
            <img
              src={assetUrl("/flowchart.webp")}
              alt="System Architecture"
              className="w-1/2 h-auto rounded-lg opacity-90"
            />
          </div>

          {/* Attribution */}
          <div className="text-center space-y-1 pt-2">
            <p className="text-white/90 text-sm">
              Technical University of Munich | M.Sc. Information Technologies for the Built Environment
            </p>
            <p className="text-[#01adef]/90 text-sm font-medium tracking-wide">
              FusionLab25 Group 2
            </p>
          </div>

          {/* Team Section */}
          <div className="pt-6 border-t border-white/10">
            <h3 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-6 text-center">Our Team</h3>
            <div className="grid grid-cols-5 gap-4">
              {TEAM_MEMBERS.map((member, index) => (
                <div key={index} className="group flex flex-col items-center text-center">
                  <div className="relative w-14 h-14 mb-2 rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-[#01adef]/60 transition-all duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <span className="text-white/90 text-xs font-medium group-hover:text-[#01adef] transition-colors">{member.name.split(' ')[0]}</span>
                  <span className="text-white/40 text-[10px] leading-tight">{member.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Continue hint */}
          <p className="text-white/40 text-sm tracking-wide pt-4">
            [ Click anywhere to continue ]
          </p>
        </div>
      </div>
    </div>
  );
}
