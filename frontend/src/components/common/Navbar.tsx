'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'SMART QUERY', path: '/' },
  { name: 'CONTEXT', path: '/context' },
  { name: 'VISION', path: '/vision' },
] as const;

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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
        </div>
      </nav>

      {/* Mobile hamburger — fixed outside <nav> so it escapes the stacking context */}
      <button
        className="md:hidden fixed top-6 right-8 z-[60] p-2 text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <div className={`fixed inset-0 z-[55] bg-white/95 backdrop-blur-3xl md:hidden flex items-center justify-center transition-transform duration-500 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-3xl font-light tracking-tighter font-mono text-slate-800 hover:text-fusionBlue transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isMobileMenuOpen ? `${200 + i * 100}ms` : '0ms' }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
