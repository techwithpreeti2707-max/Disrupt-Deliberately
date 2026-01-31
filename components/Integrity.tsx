
import React from 'react';

export const Integrity: React.FC = () => {
  const ProofItem = ({ title, context }: { title: string, context: string }) => (
    <div className="border-b border-stone-100 py-10 last:border-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h4 className="text-2xl font-serif italic text-stone-800">{title}</h4>
      <span className="text-xs uppercase tracking-widest font-bold text-stone-400">{context}</span>
    </div>
  );

  return (
    <section className="py-32">
      <div className="grid lg:grid-cols-3 gap-20">
        <div className="lg:col-span-1">
          <h3 className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-6">Real-World Expression</h3>
          <h2 className="text-3xl font-serif leading-tight">Proof through integrity, not metrics.</h2>
          <p className="mt-8 text-stone-500 font-light leading-relaxed">
            We do not measure transformation by the volume of noise, but by the depth of shift. This philosophy manifests in high-stakes environments where humanity is at risk.
          </p>
        </div>
        <div className="lg:col-span-2">
          <ProofItem title="Boardroom Conversations" context="Governance Transformation" />
          <ProofItem title="Keynotes on Consciousness" context="Global Thought Leadership" />
          <ProofItem title="Academic Ecosystems" context="Future Pedagogy" />
          <ProofItem title="First Line of Defence" context="Social Initiatives" />
          <ProofItem title="Identity Shift Journeys" context="Executive Evolution" />
        </div>
      </div>
    </section>
  );
};
