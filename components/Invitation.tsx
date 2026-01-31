
import React from 'react';

export const Invitation: React.FC = () => {
  const pathways = [
    { title: "Leadership Immersions", note: "Identity shifts" },
    { title: "Closed-Door Advisory", note: "High-stakes strategy" },
    { title: "Academic Collaborations", note: "Future pedagogy" },
    { title: "Keynotes & Strategic Dialogues", note: "Consciousness at scale" }
  ];

  return (
    <section id="dialogue" className="py-40 text-center">
      <div className="max-w-5xl mx-auto border-y border-stone-100 py-32">
        <h3 className="text-red-600 uppercase tracking-widest text-xs font-bold mb-8">The Invitation</h3>
        <h2 className="text-5xl md:text-7xl font-serif mb-12">
          This work begins with <span className="italic">conversation, not conversion.</span>
        </h2>
        <p className="text-2xl font-light text-stone-500 mb-20 max-w-3xl mx-auto leading-relaxed">
          If this resonated, that matters. We are selective and intentional because depth requires commitment.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-24 max-w-4xl mx-auto text-left">
          {pathways.map((p, idx) => (
            <div key={idx} className="p-8 border border-stone-100 bg-stone-50 rounded-sm">
              <h4 className="text-lg font-serif mb-2">{p.title}</h4>
              <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">{p.note}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-10">
          <a 
            href="mailto:techwithpreeti2707@gmail.com" 
            className="group px-16 py-6 bg-stone-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-black transition-all flex items-center gap-3"
          >
            Begin the conversation
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a 
            href="https://wa.me/919899281732"
            target="_blank"
            rel="noopener noreferrer"
            className="px-16 py-6 border-2 border-stone-900 font-bold uppercase tracking-widest text-xs hover:bg-stone-50 transition-colors"
          >
            Reach out intentionally
          </a>
        </div>
      </div>
    </section>
  );
};
