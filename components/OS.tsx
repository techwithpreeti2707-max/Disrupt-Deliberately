
import React from 'react';

export const OS: React.FC = () => {
  const layers = [
    { name: 'Self', desc: 'The internal reset. How leaders notice and choose when the old playbook fails.' },
    { name: 'Teams', desc: 'Courage as a collective discipline. Hierarchy is dead; experimentation is the new authority.' },
    { name: 'Organisations', desc: 'Structural integrity. Surfaces the costly gap between tech speed and leader readiness.' },
    { name: 'Institutions', desc: 'Relevance renewal. Breaking the cycle of legacy decay in democratized ecosystems.' },
    { name: 'Society', desc: 'The ripple effect. Leadership as an act of public conscience in the age of machines.' },
  ];

  return (
    <section id="os" className="py-48">
      <div className="max-w-5xl mb-32">
        <h3 className="text-stone-400 uppercase tracking-[0.4em] text-xs font-bold mb-8">The New Operating System</h3>
        <h2 className="text-6xl md:text-8xl font-serif leading-[1.05] mb-12">
          A <span className="italic text-red-600">Leadership Reset</span> <br/>
          for the Age of Machines.
        </h2>
        <p className="text-stone-600 text-2xl font-light leading-relaxed max-w-3xl">
          This is the NEW OS—not for machines, but for leaders who refuse to be optimized into obsolescence while technology rewrites the rules.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
        {layers.map((layer, idx) => (
          <div key={idx} className="group border-t border-stone-100 pt-10 hover:border-stone-900 transition-all">
            <span className="text-[10px] font-bold text-stone-300 group-hover:text-red-600 transition-colors uppercase tracking-[0.4em]">Layer {idx + 1}</span>
            <h4 className="text-2xl font-serif font-bold mt-6 mb-4">{layer.name}</h4>
            <p className="text-stone-500 text-sm leading-relaxed font-light">{layer.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
