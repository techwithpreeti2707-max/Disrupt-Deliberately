
import React from 'react';

export const InnerCircle: React.FC = () => {
  const experiences = [
    {
      title: "The Lab",
      type: "Self-Paced Evolution",
      desc: "Short, high-impact modules designed to shift identity. Not lessons to be learned, but provocations to be embodied.",
      features: ["Identity Frameworks", "Reflective Journaling", "Strategic Provocations"]
    },
    {
      title: "The Salon",
      type: "Live Collective Discourse",
      desc: "Synchronous disruption sessions. High-trust, high-stakes dialogues where the silence is finally named and dismantled.",
      features: ["Disruption Labs", "Peer-to-Peer Mirroring", "Live Case Studies"]
    },
    {
      title: "The Council",
      type: "Elite Advisory",
      desc: "The innermost circle. A private council for leaders navigating the threshold of systemic and personal transformation.",
      features: ["Closed-Door Strategy", "Custom Implementation", "24/7 Strategic Support"]
    }
  ];

  return (
    <section id="inner-circle" className="py-32 bg-white -mx-6 px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h3 className="text-red-600 uppercase tracking-widest text-xs font-bold mb-6">The Inner Circle™</h3>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">
              A space for those who refuse <span className="italic">to be optimized into obsolescence.</span>
            </h2>
          </div>
          <div className="text-right">
            <p className="text-stone-400 text-sm uppercase tracking-widest font-medium">Access Status</p>
            <p className="text-xl font-light italic">By Invitation Only</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <div key={idx} className="group p-10 border border-stone-100 bg-stone-50 hover:bg-stone-900 hover:text-white transition-all duration-500 flex flex-col h-full rounded-sm">
              <span className="text-xs uppercase tracking-widest font-bold text-red-600 mb-4 group-hover:text-red-500">
                {exp.type}
              </span>
              <h4 className="text-3xl font-serif mb-6">{exp.title}</h4>
              <p className="text-stone-500 group-hover:text-stone-400 font-light leading-relaxed mb-8 flex-grow">
                {exp.desc}
              </p>
              <ul className="space-y-3 mb-10">
                {exp.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium tracking-wide">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 border border-stone-900 text-stone-900 group-hover:border-white group-hover:text-white uppercase tracking-widest text-xs font-bold transition-colors">
                Request Entry
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-stone-900 text-white rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <p className="text-2xl font-serif italic mb-4">"This is not a school. It is a movement of presence."</p>
            <p className="text-stone-400 font-light">
              D!SRUPT. Deliberately.™ transforms the corporate learning ritual into a leadership catalyst. We don't track hours; we track shifts in conscience.
            </p>
          </div>
          <a href="#dialogue" className="px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest text-xs transition-colors whitespace-nowrap">
            View the OS Hub
          </a>
        </div>
      </div>
    </section>
  );
};
