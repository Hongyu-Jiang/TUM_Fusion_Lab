'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { assetUrl } from '@/lib/basePath';

// keep Loading animation
const LoadingSpinner = () => {
  const spinnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!spinnerRef.current) return;
    
    const anim = gsap.to(spinnerRef.current, {
      rotation: 360,
      duration: 1,
      repeat: -1,
      ease: "none"
    });

    return () => { anim.kill(); };
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-100 z-10">
      <div className="flex flex-col items-center gap-3">
        <div 
          ref={spinnerRef}
          className="w-8 h-8 border-2 border-slate-300 border-t-fusionBlue rounded-full" 
        />
        <span className="text-slate-500 text-sm">Loading 3D City Model...</span>
      </div>
    </div>
  );
};

interface VCMapViewerProps {
  className?: string;
}

const VCMapViewer = ({ className = "w-full h-full" }: VCMapViewerProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // When iframe loads, hide loading spinner after a short delay
  // to ensure the VCS app content is fully rendered
  const handleLoad = () => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  };

  return (
    <div className={`${className} relative`}>
      {/* only show loading spinner if not loaded */}
      {!isLoaded && <LoadingSpinner />}
      
      <iframe 
        src={assetUrl('/vcs/app/index.html')}
        className="w-full h-full border-none block"
        title="VCS Map Viewer"
        onLoad={handleLoad}
        // allow necessary features
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
};

export default VCMapViewer;