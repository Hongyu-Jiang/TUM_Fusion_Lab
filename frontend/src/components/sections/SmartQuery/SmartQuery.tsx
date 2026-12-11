'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import type { CesiumViewerRef } from '../../common/CesiumViewer';
import HochvoltNexusLogo from '../../common/HochvoltNexusLogo';
import IntroPanel from '../../common/IntroPanel';
import { useSmartQuery } from './useSmartQuery';
import { useCesiumScene } from './useCesiumScene';
import { HIDE_SCROLLBAR } from './constants';
import LayerPanel from './LayerPanel';
import ChatPanel from './ChatPanel';
import { ANALYSIS_LAYERS } from './constants';

const CesiumViewer = dynamic(() => import('../../common/CesiumViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center">
      <span className="text-white/60">Loading 3D Map...</span>
    </div>
  ),
});

export default function SmartQuery() {
  const cesiumRef = useRef<CesiumViewerRef>(null);
  const scene = useCesiumScene(cesiumRef);
  const query = useSmartQuery(cesiumRef, {
    prepareForHighlight: scene.prepareForHighlight,
    resetAfterHighlight: scene.resetAfterHighlight,
    showDesignSpace: scene.showDesignSpace,
    showAsBuiltSpace: scene.showAsBuiltSpace,
  });

  return (
    <section id="smart-query" className="fixed inset-0 w-full h-screen overflow-hidden">
      {/* 3D Viewer */}
      <div className="absolute inset-0">
        <CesiumViewer
          ref={cesiumRef}
          className="w-full h-full"
          onReady={scene.handleViewerReady}
          onFeatureClick={query.handleFeatureClick}
          geoJsonPath={query.pathData}
          activeLayer={query.activeLayer ? ANALYSIS_LAYERS[query.activeLayer] : null}
        />
      </div>

      {/* CLI Interface — responsive container */}
      <div className="
        absolute inset-0 z-20 flex flex-col font-mono
        pt-5 pointer-events-none
        md:inset-auto md:top-4 md:left-4 md:bottom-0 md:w-1/3 md:pt-0 md:p-4
        md:pointer-events-auto
      ">
        {/* A. Header section — title (no background) */}
        <div className="select-none pointer-events-auto px-3 pt-3 md:px-0 md:pt-0">
          {/* Desktop: full ASCII logo */}
          <div className="hidden md:block">
            <HochvoltNexusLogo
              colorStart="#01adef"
              colorEnd="#ade6ed"
              fontSize={5}
              glow={false}
              style={{ padding: 0 }}
            />
          </div>
          {/* Mobile: compact text logo */}
          <div className="md:hidden pr-14">
            <h1 className="text-2xl font-bold tracking-widest text-[#01adef]">
              HOCHVOLTNEXUS
            </h1>
          </div>
        </div>

        {/* A2. Header content — with background */}
        <div className="
          select-none pointer-events-auto
          bg-white/60 backdrop-blur-sm p-3 pt-0
          md:mt-5 md:bg-white/60 md:backdrop-blur-sm md:rounded-t-lg md:p-3 md:pt-0
        ">
          <div className="mt-3 text-sm text-black tracking-widest whitespace-nowrap hidden md:block">
            ═══════════════════════════════════════════════════════
          </div>
          <div className="md:pl-3">
            <div className="text-xs md:text-sm text-black font-medium tracking-wider mt-1">
              DIGITAL TWIN INTERFACE v1.0 // BIM + GIS
              <span className="hidden md:inline"> QUERY SYSTEM</span>
            </div>

            <LayerPanel visibility={scene.layerVisibility} onToggle={scene.toggleLayer} onClearAll={query.handleClearAll} />
          </div>
        </div>

        {/* B. Spacer — transparent on mobile, hidden on desktop */}
        <div className="flex-1 md:hidden" />

        {/* C. Chat section */}
        <div className="
          h-[20vh] flex flex-col
          bg-white/60 backdrop-blur-sm p-3 pointer-events-auto
          md:h-auto md:flex-1 md:min-h-0
          md:bg-white/60 md:backdrop-blur-sm md:rounded-b-lg md:p-3
        ">
          <ChatPanel
            messages={query.messages}
            isLoading={query.isLoading}
            input={query.input}
            onInputChange={query.setInput}
            onSubmit={query.handleSubmit}
            onShowInfo={() => query.setShowIntroPanel(true)}
            onExampleClick={(question) => {
              query.setInput(question);
              query.inputRef.current?.focus();
            }}
            scrollRef={query.scrollRef}
            inputRef={query.inputRef}
          />
        </div>
      </div>

      {/* D. Semantic Info panel */}
      {query.selectedFeature && (
        <div className="
          absolute z-20 bg-white/60 backdrop-blur-sm rounded-lg p-4
          bottom-[22vh] left-3 right-3
          md:bottom-8 md:right-8 md:left-auto md:max-w-sm
        ">
          <div className="text-sm font-mono font-bold text-black tracking-wider mb-2">Semantic Info</div>
          <pre className={`font-mono text-sm text-black font-medium whitespace-pre-wrap overflow-auto max-h-[20vh] md:max-h-[40vh] ${HIDE_SCROLLBAR}`}>
            {JSON.stringify({ id: query.selectedFeature.id, ...query.selectedFeature.properties }, null, 2)}
          </pre>
        </div>
      )}

      {/* Intro Panel */}
      {query.showIntroPanel && <IntroPanel onClose={() => query.setShowIntroPanel(false)} />}

    </section>
  );
}
