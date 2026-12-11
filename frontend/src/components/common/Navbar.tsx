'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

const NAV_LINKS = [
  { name: 'SMART QUERY', path: '/' },
  { name: 'CONTEXT', path: '/context' },
  { name: 'VISION', path: '/vision' },
] as const;

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.to('.mobile-menu', { x: '0%', duration: 0.6, ease: 'power4.out' });
      gsap.fromTo('.mobile-link', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2, ease: 'power2.out' });
    } else {
      gsap.to('.mobile-menu', { x: '100%', duration: 0.6, ease: 'power4.in' });
    }
  }, [isMobileMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-transparent py-6">
        <div className="container mx-auto px-8 flex justify-end items-center">
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`flex items-center gap-2 text-sm font-medium tracking-wider font-mono transition-all duration-300 ${pathname === link.path ? 'text-black' : 'text-black/60 hover:text-black'}`}
              >
                <span className={`w-3 h-3 border-2 transition-all duration-300 ${pathname === link.path ? 'bg-[#01adef] border-[#01adef]' : 'border-black/40 hover:border-black'}`} />
                {link.name}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden p-2 text-slate-800 z-50 hover:bg-slate-100 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div className="mobile-menu fixed inset-0 z-40 bg-white/95 backdrop-blur-3xl translate-x-full md:hidden flex items-center justify-center">
        <div className="flex flex-col items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="mobile-link text-3xl font-light tracking-tighter font-mono text-slate-800 hover:text-fusionBlue transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
