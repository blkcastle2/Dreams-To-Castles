import React, { useState } from "react";
import { CURRICULUM_MODULES } from "../data";
import { Plus, Minus, Clock, MapPin, Calendar } from "lucide-react";

export default function Curriculum() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="curriculum-section" className="w-full py-20 px-4 border-t border-white/10 bg-black relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 font-mono text-[10px] tracking-[0.2em] uppercase">
            Curriculum Breakdown
          </span>
          <h2 id="curriculum-heading" className="font-display text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white leading-none">
            Here's what <span className="text-white/40">we'll build</span>
          </h2>
          <p className="text-white/60 max-w-lg mx-auto text-sm leading-relaxed">
            Everything you need is organized into 5 practical, sequential modules designed for direct implementation. No hypothetical lectures — purely practical blueprints.
          </p>
        </div>

        {/* Modules Accordion list */}
        <div id="curriculum-list" className="space-y-4">
          {CURRICULUM_MODULES.map((module, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={module.num}
                id={`curriculum-row-${module.num}`}
                className={`border rounded-[20px] transition-all overflow-hidden ${
                  isOpen 
                    ? "border-white/20 bg-white/[0.03]" 
                    : "border-white/10 bg-black/40 hover:border-white/20"
                }`}
              >
                {/* Header click bar */}
                <button
                  type="button"
                  onClick={() => toggleModule(idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer group"
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    {/* Big mono number */}
                    <span className={`font-mono text-xl md:text-3xl font-black italic transition-colors ${
                      isOpen ? "text-white" : "text-white/30 group-hover:text-white/50"
                    }`}>
                      {module.num}
                    </span>
                    
                    <div>
                      <h3 className="font-display font-black uppercase italic text-white text-base md:text-lg group-hover:text-white/95 transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-white/50 text-xs mt-0.5 line-clamp-1 font-sans font-normal md:max-w-md leading-relaxed">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-white/60 text-[10px] uppercase font-bold tracking-wider whitespace-nowrap bg-white/5 border border-white/10 px-2 py-0.5 rounded-lg flex items-center gap-1">
                      <Clock size={11} className="text-white/40" /> {module.duration}
                    </span>
                    <span className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-white/60 group-hover:text-white transition-colors">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-white/10 text-sm animate-fade-in space-y-4">
                    <p className="text-white/80 leading-relaxed max-w-2xl font-sans">
                      {module.description}
                    </p>
                    
                    <div className="space-y-3 pt-2">
                       <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block font-bold">
                        WHAT YOU WILL ACCOMPLISH:
                      </span>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans text-white/70">
                        {module.bullets.map((bullet, bidx) => (
                          <li key={bidx} className="flex items-start gap-2.5">
                            <span className="text-white/30 font-mono select-none mt-0.5">•</span>
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
