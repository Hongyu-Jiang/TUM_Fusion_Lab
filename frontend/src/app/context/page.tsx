'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// Dynamically import components to avoid SSR issues with Three.js and GSAP
const Context = dynamic(() => import('@/components/sections/Context'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-white" />
});

export default function ContextPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      {/* Narrative Section - Technical introduction */}
      <section className="w-full pt-24 md:pt-32 pb-8 md:pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-base md:text-lg tracking-[0.2em]">// SITE INTELLIGENCE</span>

            <div className="mt-8 space-y-6 text-black/70 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                Before reimagining a building, we must first understand where it stands.
                The Hochvolthaus occupies a pivotal corner in Munich&apos;s university district—
                Theresienstraße meets Luisenstraße, TUM&apos;s northern campus unfolds around it.
              </p>

              <p>
                This section compiles geospatial data, historical records, and spatial analysis
                to construct a comprehensive portrait of place.
              </p>
            </div>

            <div className="mt-12 text-black/40 text-base md:text-lg">
              [target: 48.15059°N, 11.56745°E]
            </div>
          </div>
        </div>
      </section>

      {/* Context Section - GIS, Timeline, Features */}
      <section className="snap-section">
        <Context />
      </section>

      {/* Narrative: Closing - The Vision Ahead */}
      <section className="w-full py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="font-mono">
            <span className="text-black/40 text-sm tracking-[0.2em]">// CONTEXT.COMPLETE</span>

            <div className="mt-4 space-y-4 text-black/60 text-xl md:text-2xl leading-relaxed max-w-5xl">
              <p>
                Site analyzed. History mapped. Spatial potential quantified.
              </p>
              <p>
                The Hochvolthaus emerges as more than aging infrastructure—it is latent possibility.
                Sixty years of scientific heritage, a commanding urban position, and 15 meters of
                vertical void await transformation into something new: a nexus for student life,
                creative production, and collaborative research.
              </p>
              <p className="text-fusionBlue">
                The data is clear. The next step is vision.
              </p>
            </div>

            <div className="mt-6 text-black/30 text-sm">
              [context.export() — ready for vision.init()]
            </div>
          </div>
        </div>
      </section>

      {/* Simple CLI-styled CTA */}
      <section className="w-full py-20 flex flex-col items-center justify-center bg-white border-t border-black/10">
        <Link href="/vision" className="group font-mono text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-black/40 block mb-2">Next Chapter</span>
          <div className="flex items-center gap-3">
            <span className="text-black/60">{'>'}</span>
            <span className="text-3xl md:text-4xl tracking-tight text-black/80 group-hover:text-fusionBlue transition-colors">
              Explore Vision
            </span>
            <ArrowRight className="w-6 h-6 text-black/40 group-hover:text-fusionBlue group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </section>
    </main>
  );
}
