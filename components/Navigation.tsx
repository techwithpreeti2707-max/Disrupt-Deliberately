
import React from 'react';

interface NavigationProps {
  scrolled: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 border-b border-stone-100 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tighter flex items-baseline gap-1">
          D<span className="text-red-600">!</span>SRUPT. <span className="font-light">Deliberately.™</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-medium uppercase tracking-[0.2em]">
          <a href="#problem" className="hover:text-red-600 transition-colors">The Friction</a>
          <a href="#os" className="hover:text-red-600 transition-colors">Operating System</a>
          <a href="#inner-circle" className="hover:text-red-600 transition-colors">Inner Circle</a>
          <a href="#founder" className="hover:text-red-600 transition-colors">Leadership</a>
          <a href="#dialogue" className="px-4 py-2 bg-stone-900 text-white hover:bg-red-600 transition-all">Initiate Dialogue</a>
        </div>
      </div>
    </nav>
  );
};
