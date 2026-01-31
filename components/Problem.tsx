
import React from 'react';

export const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-48 border-t border-stone-100">
      <div className="grid lg:grid-cols-2 gap-32 items-start">
        <div className="space-y-10">
          <h3 className="text-red-600 uppercase tracking-widest text-xs font-bold">The Costly Gap</h3>
          <h2 className="text-6xl md:text-7xl font-serif leading-tight">
            Organizations are upgrading technology at speed. <br/>
            <span className="italic text-stone-400">Leadership is being left behind.</span>
          </h2>
          <p className="text-stone-400 text-sm uppercase tracking-[0.3em] font-medium">
            And that gap is becoming existential.
          </p>
        </div>
        
        <div className="space-y-12 text-2xl text-stone-600 leading-relaxed font-light">
          <p>
            This is not a time for cosmetic change. Adding a new KPI or renaming values won’t fix it. What’s breaking isn’t the strategy—it’s the Operating System.
          </p>
          <p className="text-stone-900 font-serif italic border-l-2 border-red-600 pl-8 py-2">
            "The systems we still trust were designed for stability, hierarchy, and predictability—none of which exist anymore."
          </p>
          <p className="text-lg text-stone-500 font-normal">
            When the old playbook stops working, leaders either retreat into compliance or advance into <span className="text-stone-900 font-bold">Deliberate D!sruption.</span>
          </p>
        </div>
      </div>
    </section>
  );
};
