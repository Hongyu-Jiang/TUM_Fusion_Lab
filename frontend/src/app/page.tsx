'use client';

import dynamic from 'next/dynamic';

// Dynamically import SmartQuery component to avoid SSR issues
const SmartQuery = dynamic(() => import('@/components/sections/SmartQuery'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-slate-400">Loading Smart Query...</div>
    </div>
  )
});

export default function Home() {
  return (
    <div className="pt-20">
      <SmartQuery />
    </div>
  );
}
