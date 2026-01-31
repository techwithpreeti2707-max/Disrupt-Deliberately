
import React, { useState } from 'react';
import { getReflectionResponse } from '../services/geminiService';

export const ReflectionMirror: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReflect = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const res = await getReflectionResponse(input);
    setResponse(res);
    setLoading(false);
  };

  return (
    <section className="py-32">
      <div className="max-w-3xl mx-auto border border-stone-200 p-12 rounded-lg bg-stone-50 shadow-sm">
        <h3 className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-6">The Mirror</h3>
        <h2 className="text-3xl font-serif mb-8">What is the "something" you can't quite name?</h2>
        <div className="space-y-6">
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe a leadership tension or a silence you've noticed..."
            className="w-full h-32 p-4 bg-white border border-stone-200 rounded focus:outline-none focus:border-stone-900 transition-colors resize-none font-light"
          />
          <button 
            onClick={handleReflect}
            disabled={loading}
            className="w-full py-4 bg-stone-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-black transition-colors disabled:opacity-50"
          >
            {loading ? 'Sifting through the noise...' : 'Seek Revealing Truth'}
          </button>
          
          {response && (
            <div className="mt-8 p-6 bg-white border-l-4 border-stone-900 animate-fade-in">
              <p className="italic text-lg text-stone-700 font-light leading-relaxed">
                "{response}"
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
