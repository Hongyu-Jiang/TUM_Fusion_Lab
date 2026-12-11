'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { AlertTriangle, Move3d, RotateCcw, ZoomIn } from 'lucide-react';
import gsap from 'gsap';
import LoadingDots from './LoadingDots';
import { env } from '@/lib/env';

interface IFCViewerProps {
  /** Speckle project URL: https://app.speckle.systems/projects/{projectId}/models/{modelId} */
  url?: string;
  className?: string;
}

/**
 * Converts a Speckle project URL to an embeddable viewer URL.
 * Appends embed configuration hash for iframe mode.
 */
function getEmbedUrl(url: string): string {
  const EMBED_PARAMS = '#embed=%7B%22isEnabled%22%3Atrue%7D'; // {"isEnabled":true}
  
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(Boolean);
    
    // Expected format: /projects/{projectId}/models/{modelId}
    const isValidFormat = pathParts[0] === 'projects' && pathParts[2] === 'models';
    
    if (isValidFormat) {
      const [, projectId, , modelId] = pathParts;
      return `https://app.speckle.systems/projects/${projectId}/models/${modelId}${EMBED_PARAMS}`;
    }
    
    return `${url}${EMBED_PARAMS}`;
  } catch {
    return `${url}${EMBED_PARAMS}`;
  }
}

// Loading overlay component with GSAP animations
const LoadingOverlay = () => {
  const cubeRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const anims: gsap.core.Tween[] = [];

    // Pulse animation for cube
    if (cubeRef.current) {
      anims.push(gsap.to(cubeRef.current, {
        opacity: 0.6,
        scale: 1.05,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      }));
    }

    // Spin animation for icon
    if (spinnerRef.current) {
      anims.push(gsap.to(spinnerRef.current, {
        rotation: 360,
        duration: 3,
        repeat: -1,
        ease: "none"
      }));
    }

    return () => {
      anims.forEach(anim => anim.kill());
    };
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/95 backdrop-blur-sm z-10">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div ref={cubeRef} className="w-16 h-16 border-2 border-fusionBlue/30 rounded-lg" />
          <Move3d 
            ref={spinnerRef}
            size={32} 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-fusionBlue" 
          />
        </div>
        <div className="text-center">
          <span className="text-white/80 text-sm font-medium tracking-wide">
            Loading 3D Model
          </span>
          <div className="flex items-center justify-center mt-2">
            <LoadingDots />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * IFCViewer Component
 * 
 * Renders an embedded Speckle 3D viewer for BIM/IFC models.
 * Uses Speckle's official iframe embed for maximum compatibility.
 * 
 * Features:
 * - Automatic URL conversion to embed format
 * - Loading state with animated spinner
 * - Error handling with visual feedback
 * - Interactive controls hint overlay
 */
const IFCViewer = ({ 
  url = env.speckleModelUrl,
  className = "w-full h-full"
}: IFCViewerProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Memoize embed URL to prevent unnecessary recalculations
  const embedUrl = useMemo(() => getEmbedUrl(url), [url]);

  const handleLoad = () => setIsLoading(false);
  
  const handleError = () => {
    setError('Failed to load 3D viewer');
    setIsLoading(false);
  };

  return (
    <div className={`${className} relative bg-slate-900 overflow-hidden`}>
      {/* Speckle Embedded Viewer */}
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        title="Speckle 3D BIM Viewer"
        onLoad={handleLoad}
        onError={handleError}
        allow="fullscreen"
      />

      {/* Loading Overlay */}
      {isLoading && !error && <LoadingOverlay />}

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/95 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center gap-4 text-center px-6">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertTriangle size={32} className="text-red-400" />
            </div>
            <div>
              <p className="text-white/90 font-medium mb-1">Unable to Load Model</p>
              <p className="text-white/50 text-sm max-w-xs">
                {error}. Please check your connection and try again.
              </p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      
      {/* Controls Hint Overlay */}
      {!isLoading && !error && (
        <div className="absolute bottom-4 left-4 pointer-events-none">
          <div className="flex items-center gap-3 text-[10px] text-white/60 bg-black/40 backdrop-blur-sm px-3 py-2 rounded-lg">
            <span className="flex items-center gap-1">
              <RotateCcw size={12} /> Rotate
            </span>
            <span className="w-px h-3 bg-white/20" />
            <span className="flex items-center gap-1">
              <Move3d size={12} /> Pan
            </span>
            <span className="w-px h-3 bg-white/20" />
            <span className="flex items-center gap-1">
              <ZoomIn size={12} /> Zoom
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default IFCViewer;

