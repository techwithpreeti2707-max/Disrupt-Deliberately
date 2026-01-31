
import React from 'react';

export const Founder: React.FC = () => {
  return (
    <section id="founder" className="py-60 border-t border-stone-100">
      <div className="flex flex-col lg:flex-row gap-24 items-start">
        {/* Profile Image with Professional Framing */}
        <div className="w-full lg:w-5/12 aspect-[4/5] bg-stone-100 relative overflow-hidden rounded-sm group">
          <img 
            src="dr_preeti_jain.jpg" 
            alt="Dr. Preeti Jain" 
            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
            style={{ objectPosition: 'center 20%' }}
            onError={(e) => {
              // Fallback to a high-end professional placeholder if the file is missing
              e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 border-[30px] border-white/5 pointer-events-none"></div>
          <div className="absolute bottom-8 left-8">
            <p className="text-white text-[10px] uppercase tracking-[0.5em] font-bold bg-stone-900/40 backdrop-blur-md px-4 py-2">
              Leadership Architect
            </p>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="w-full lg:w-7/12 space-y-16">
          <div className="space-y-6">
            <h3 className="text-red-600 uppercase tracking-[0.4em] text-xs font-bold">The Architect</h3>
            <h2 className="text-6xl md:text-7xl font-serif leading-tight text-stone-900">
              Dr. Preeti Jain <br/>
              <span className="italic text-stone-400">The Bridge to Relevance.</span>
            </h2>
          </div>
          
          <div className="space-y-10 text-2xl font-light text-stone-600 leading-relaxed">
            <p>
              In a world where technology is rewriting the rules with every wave of innovation, leadership is no longer about <span className="text-stone-900 font-medium italic">louder machines or faster lines.</span>
            </p>
            
            <p className="text-stone-900 font-serif text-3xl italic border-l-4 border-red-600 pl-10 py-4">
              "The competitive advantage isn't machinery. It's a mindset. It's the Bolder Mind."
            </p>

            <div className="space-y-6 text-xl">
              <p>
                Dr. Preeti Jain has walked complex systems—not as an observer, but as a catalyst. She understands that as hierarchy flattens and technology is democratized, authority is no longer granted by title. <strong>It must be earned every day.</strong>
              </p>
              <p>
                She bridges the visceral gap between <strong>leadership and humanity</strong>, ensuring that as machines optimize, leaders remain awake.
              </p>
            </div>

            <div className="pt-12 flex flex-col sm:flex-row items-center gap-12">
              <a 
                href="https://iconsofindia.net/dr-preeti-jain-redefining-leadership-where-technology-meets-purpose/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-xs uppercase tracking-[0.4em] font-bold border-b-2 border-stone-900 hover:border-red-600 transition-all pb-2"
              >
                Read the Leadership Profile
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
              </a>
              <p className="text-stone-400 text-xs uppercase tracking-[0.2em] italic font-medium">
                "This work is not about visibility. It is about responsibility."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
