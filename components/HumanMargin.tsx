
import React from 'react';

export const HumanMargin: React.FC = () => {
  return (
    <section className="py-48 bg-stone-50 -mx-6 px-12 rounded-[4rem] my-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2 space-y-12">
            <h3 className="text-stone-400 uppercase tracking-widest text-xs font-bold">The Competitive Advantage</h3>
            <h2 className="text-6xl md:text-7xl font-serif leading-[1.1]">
              Not louder machines. <br/>
              <span className="italic">Bolder minds.</span>
            </h2>
            <div className="space-y-8 text-xl text-stone-600 font-light leading-relaxed">
              <p>
                AI has made ideas borderless—but courage still remains human. In an age of intelligent machines, the "Human Margin" is no longer a soft skill; it is your only hard moat.
              </p>
              <p className="font-medium text-stone-900">
                The future belongs to leaders who treat people as their strongest machine and encourage experimentation, not defend tradition.
              </p>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-1 gap-6">
              {[
                { label: "Hierarchy", status: "Dead", desc: "Technology has democratized innovation. Authority is now a daily choice." },
                { label: "Predictability", status: "Defunct", desc: "Stability is a legacy hallucination. Resilience is the new currency." },
                { label: "Intelligence", status: "Commoditized", desc: "Data is everywhere. Conscience is the only rare resource left." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 border border-stone-100 shadow-sm group hover:border-red-600 transition-colors">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400">{item.label}</span>
                    <span className="text-xs font-bold text-red-600 uppercase tracking-widest">{item.status}</span>
                  </div>
                  <p className="text-stone-900 font-serif text-xl italic">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
