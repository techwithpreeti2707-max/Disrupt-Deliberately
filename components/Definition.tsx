
import React from 'react';

export const Definition: React.FC = () => {
  const acronym = [
    { char: 'D', word: 'Dare', desc: 'The courage to step into the unknown.' },
    { char: '!', word: '!gnorance', desc: 'When we stop learning but keep leading.' },
    { char: 'S', word: 'Silence', desc: 'When truth becomes inconvenient.' },
    { char: 'R', word: 'Rot', desc: 'When outdated practices survive on habit alone.' },
    { char: 'U', word: 'Uplift', desc: 'Moving beyond growth to human elevation.' },
    { char: 'P', word: 'People', desc: 'The primary intelligence of any system.' },
    { char: 'T', word: 'Together', desc: 'Sustained societal impact is communal.' },
  ];

  return (
    <section className="py-40 bg-stone-900 text-white -mx-6 px-12 rounded-[3rem]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-32">
          <h2 className="text-stone-500 uppercase tracking-widest text-xs font-bold mb-12">The Philosophy</h2>
          <h3 className="text-5xl md:text-7xl font-serif leading-tight mb-12">
            Courage <span className="italic text-stone-400">with Intention.</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <p className="text-2xl text-stone-400 font-light leading-relaxed">
              D!SRUPT. Deliberately.™ is not about chaos, noise, or rebellion. It is about the disciplined act of choosing humanity over complacency.
            </p>
            <div className="p-8 border border-stone-800 rounded-lg bg-stone-900/50">
              <h4 className="text-red-600 uppercase tracking-widest text-xs font-bold mb-4">Why "Deliberately" matters:</h4>
              <p className="text-stone-500 text-sm leading-relaxed">
                Because change without conscience creates damage. And courage without direction becomes chaos. Deliberate disruption is disciplined, human-first, and profoundly accountable.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-20">
          {acronym.map((item, idx) => (
            <div key={idx} className="group transition-all">
              <span className="text-4xl font-serif font-bold text-stone-700 group-hover:text-red-600 transition-colors">
                {item.char}
              </span>
              <h4 className="text-xl font-medium mt-4 tracking-tight">{item.word}</h4>
              <p className="text-stone-500 text-sm mt-3 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
