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
  const query = useSmartQuery(cesiumRef, { prepareForHighlight: scene.prepareForHighlight });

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

      {/* CLI Interface */}
      <div className="absolute top-4 left-4 bottom-0 z-20 w-1/3 p-4 font-mono">
        {/* Title */}
        <div className="mb-6 select-none">
          <HochvoltNexusLogo
            colorStart="#01adef"
            colorEnd="#ade6ed"
            fontSize={5}
            glow={false}
            style={{ padding: 0 }}
          />
          <div className="mt-3 text-sm text-black tracking-widest whitespace-nowrap">
            ═══════════════════════════════════════════════════════
          </div>
          <div className="text-sm text-black font-medium tracking-wider mt-1">
            DIGITAL TWIN INTERFACE v1.0 // BIM + GIS QUERY SYSTEM
          </div>
        </div>

        <LayerPanel visibility={scene.layerVisibility} onToggle={scene.toggleLayer} />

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

      {/* Feature Info */}
      {query.selectedFeature && (
        <pre className={`absolute bottom-8 right-8 z-20 max-w-sm font-mono text-sm text-black font-medium whitespace-pre-wrap overflow-auto max-h-[40vh] ${HIDE_SCROLLBAR}`}>
          {JSON.stringify({ id: query.selectedFeature.id, ...query.selectedFeature.properties }, null, 2)}
        </pre>
      )}

      {/* Intro Panel */}
      {query.showIntroPanel && <IntroPanel onClose={() => query.setShowIntroPanel(false)} />}

      {/* If seleceted or has pathdata, show a clear button */}
      {(query.selectedFeature || query.pathData) && (
        <button
          onClick={() => {
            query.handleFeatureClick({ id: '' });
          }}
          className="absolute top-20 right-4 bg-white/90 text-black px-3 py-1 rounded shadow text-sm font-mono z-30 hover:bg-white"
        >
          [CLEAR] Clear Selection
        </button>
      )}
    </section>
  );
}
