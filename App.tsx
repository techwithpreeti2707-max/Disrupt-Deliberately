
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Definition } from './components/Definition';
import { OS } from './components/OS';
import { InnerCircle } from './components/InnerCircle';
import { Integrity } from './components/Integrity';
import { Founder } from './components/Founder';
import { Invitation } from './components/Invitation';
import { ReflectionMirror } from './components/ReflectionMirror';
import { HumanMargin } from './components/HumanMargin';
import { RelevanceCheck } from './components/RelevanceCheck';
import { Navigation } from './components/Navigation';
import { Manifesto } from './components/Manifesto';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-900 selection:bg-stone-900 selection:text-white overflow-x-hidden">
      <Navigation scrolled={scrolled} />
      
      <main>
        <Hero />
        
        <div className="max-w-6xl mx-auto px-6">
          <Problem />
          <HumanMargin />
          <Definition />
          <ReflectionMirror />
          <OS />
          <InnerCircle />
          <RelevanceCheck />
          <Integrity />
          <Founder />
          <Invitation />
          <Manifesto />
        </div>
      </main>

      <footer className="py-20 border-t border-stone-100 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-stone-500 uppercase tracking-widest font-medium">
            <span>D<span className="text-red-600">!</span>SRUPT. Deliberately.™</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-black transition-colors">Privacy</a>
              <a href="#" className="hover:text-black transition-colors">Legal</a>
              <a href="#" className="hover:text-black transition-colors">Ethics</a>
            </div>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
