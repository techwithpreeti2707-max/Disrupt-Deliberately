
import React, { useState } from 'react';

export const RelevanceCheck: React.FC = () => {
  const [stage, setStage] = useState(0);
  const questions = [
    {
      q: "When a complex decision arises, do you prioritize the 'Data Insight' or the 'Human Impact' first?",
      options: ["Data Insight", "Human Impact"],
      insight: "Algorithms optimize for data. Leaders optimize for the impact that data misses."
    },
    {
      q: "Is your organization currently using technology to 'Empower People' or to 'Efficiency-Audit' them?",
      options: ["Empower People", "Efficiency Audit"],
      insight: "Auditing creates compliance. Empowerment creates D!sruption."
    },
    {
      q: "Do your people feel safe enough to tell you that your most optimized plan is ethically flawed?",
      options: ["Yes, Absolutely", "Probably Not"],
      insight: "Silence in a machine-led world is the fastest path to cultural rot."
    }
  ];

  return (
    <section className="py-32">
      <div className="max-w-4xl mx-auto bg-stone-900 text-white p-12 md:p-20 rounded-[2rem] overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-3xl -mr-32 -mt-32"></div>
        
        <div className="relative z-10">
          <h3 className="text-stone-500 uppercase tracking-widest text-xs font-bold mb-8">Relevance Audit</h3>
          
          {stage < questions.length ? (
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-serif mb-12 leading-tight">
                {questions[stage].q}
              </h2>
              <div className="flex flex-col md:flex-row gap-6">
                {questions[stage].options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => setStage(stage + 1)}
                    className="px-8 py-4 border border-stone-700 hover:border-white transition-all text-sm font-bold uppercase tracking-widest text-left md:text-center flex-1"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in text-center py-10">
              <h2 className="text-4xl font-serif mb-8 italic text-red-500">
                You are noticing the friction.
              </h2>
              <p className="text-xl text-stone-400 font-light mb-12 max-w-2xl mx-auto">
                Machine intelligence is certain. Human leadership is courageous. <br/>
                Which operating system are you running?
              </p>
              <button 
                onClick={() => setStage(0)}
                className="text-xs uppercase tracking-widest font-bold border-b border-stone-500 hover:border-white pb-1 transition-all"
              >
                Restart the Audit
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
