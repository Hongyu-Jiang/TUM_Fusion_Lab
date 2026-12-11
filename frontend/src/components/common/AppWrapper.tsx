'use client';

import { useState } from 'react';
import LoadingScreen from './LoadingScreen';
import IntroPanel from './IntroPanel';
import Navbar from './Navbar';

interface AppWrapperProps {
  children: React.ReactNode;
}

export default function AppWrapper({ children }: AppWrapperProps) {
  const [showLoading, setShowLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    setShowIntro(true);
  };

  const handleIntroClose = () => {
    setShowIntro(false);
  };

  return (
    <>
      {showLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {showIntro && <IntroPanel onClose={handleIntroClose} />}
      <Navbar />
      {children}
    </>
  );
}
