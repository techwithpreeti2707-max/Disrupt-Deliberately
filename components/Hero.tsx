
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 bg-white">
      <div className="space-y-16 max-w-7xl animate-fade-in">
        {/* The Brand Anchor */}
        <div className="space-y-6">
          <h2 className="text-xs uppercase tracking-[0.8em] text-red-600 font-bold mb-4">
            D!SRUPT. Deliberately.™
          </h2>
          
          {/* The High-End One-Liner */}
          <p className="text-xl md:text-2xl font-light tracking-tight text-stone-500 max-w-5xl mx-auto leading-relaxed">
            The definitive <span className="text-stone-900 font-medium">Leadership Reset</span> for an era where hierarchy is flattening, <br className="hidden lg:block" /> 
            technology is democratized, and authority must now be <span className="text-stone-900 italic">earned every day.</span>
          </p>
        </div>

        {/* The Primary Provocation */}
        <div className="space-y-12">
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif leading-[0.95] tracking-tighter text-stone-900 max-w-6xl mx-auto">
            What are you still tolerating <br className="hidden lg:block" />
            <span className="italic font-normal">— that your people already see?</span>
          </h1>
          
          <div className="max-w-2xl mx-auto border-t border-stone-100 pt-12">
            <p className="text-sm uppercase tracking-[0.4em] font-bold text-stone-400 leading-relaxed mb-10">
              A re-architecture of how you think, decide, and lead <br/> in the age of intelligent machines.
            </p>
            
            <a 
              href="#problem" 
              className="group inline-flex items-center gap-6 text-xs font-bold uppercase tracking-[0.4em] border-b-2 border-stone-900 pb-4 hover:border-red-600 transition-all duration-700"
            >
              Enter the Reset
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-3 transition-transform duration-700"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
