
import React from 'react';

export const Manifesto: React.FC = () => {
  return (
    <section className="py-72 bg-white text-center border-t border-stone-50">
      <div className="max-w-5xl mx-auto space-y-24 px-6">
        <div className="space-y-8">
          <p className="text-red-600 text-xs tracking-[0.6em] font-bold uppercase">The Final Close</p>
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tighter text-stone-900 leading-[0.9]">
            Hierarchy is Dead. <br className="hidden md:block" />
            <span className="italic font-normal text-stone-400">Long live the Leader.</span>
          </h2>
        </div>

        <div className="space-y-16 text-3xl md:text-5xl font-serif text-stone-800 leading-[1.2] max-w-4xl mx-auto">
          <p className="italic">"The future will not reward the loudest leaders. It will reward the most awake ones."</p>
          <div className="space-y-4">
            <p className="text-stone-900 text-xl font-sans font-bold uppercase tracking-[0.4em]">Dare Ignorance. Silence. Rot.</p>
            <p className="text-stone-400 text-xl font-sans font-medium uppercase tracking-[0.3em]">Uplift People Together. Deliberately.</p>
          </div>
        </div>

        <div className="pt-24 space-y-6">
          <p className="text-stone-300 text-lg font-light italic">
            What will you tolerate tomorrow?
          </p>
          <div className="font-bold text-3xl tracking-tighter text-stone-900 opacity-20">
            D<span className="text-red-600">!</span>SRUPT.
          </div>
        </div>
      </div>
    </section>
  );
};
