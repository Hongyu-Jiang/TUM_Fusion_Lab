'use client';

import dynamic from 'next/dynamic';

// Dynamically import Vision component to avoid SSR issues with Three.js
const Vision = dynamic(() => import('@/components/sections/vision'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-slate-400">Loading Vision Page...</div>
    </div>
  )
});

export default function VisionPage() {
  return (
    <div className="pt-20">
      <Vision />
    </div>
  );
}
