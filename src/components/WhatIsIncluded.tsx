import React from "react";
import { INCLUDED_BENEFITS } from "../data";
import { Check, Sparkles } from "lucide-react";

interface WhatIsIncludedProps {
  onOpenCheckout: () => void;
}

export default function WhatIsIncluded({ onOpenCheckout }: WhatIsIncludedProps) {
  return (
    <div id="what-is-included-section" className="w-full py-20 px-4 border-t border-white/10 bg-[#050505] relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 font-mono text-[10px] tracking-[0.2em] uppercase">
            Pricing & Deliverables Checklist
          </span>
          <h2 id="what-is-included-heading" className="font-display text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white leading-none">
            What's <span className="text-white/40">Included</span>
          </h2>
          <p className="text-white/60 max-w-lg mx-auto text-sm leading-relaxed">
            You aren't just registering for a chat. You're receiving John's entire operational toolkit, system templates, and live instructions.
          </p>
        </div>

        {/* Bento/Grid style listing of items */}
        <div id="deliverable-cards-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INCLUDED_BENEFITS.map((benefit, bidx) => (
            <div
              key={bidx}
              id={`deliverable-card-${bidx}`}
              className={`p-6 rounded-[24px] flex flex-col justify-between transition-all ${
                benefit.isBonus 
                  ? "bg-white text-black shadow-[0_20px_40px_rgba(255,255,255,0.05)] border-0" 
                  : "bg-black/40 text-white border border-white/10 hover:border-white/20"
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className={`font-mono text-[9px] uppercase font-bold tracking-[0.25em] ${
                    benefit.isBonus ? "text-black/50" : "text-white/45"
                  }`}>
                    {benefit.isBonus ? "🔥 FREE BONUS" : `DELIVERABLE ${benefit.num}`}
                  </span>
                  
                  <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                    benefit.isBonus ? "bg-black/10 text-black" : "bg-white/5 text-white/70 border border-white/10"
                  }`}>
                    Value: {typeof benefit.value === "number" ? `$${benefit.value}` : benefit.value}
                  </span>
                </div>

                <div>
                  <h4 className={`font-display font-black uppercase text-lg ${
                    benefit.isBonus ? "text-black" : "text-white"
                  }`}>
                    {benefit.title}
                  </h4>
                  <p className={`text-xs mt-1 leading-relaxed ${
                    benefit.isBonus ? "text-black/70" : "text-white/50"
                  }`}>
                    {benefit.description}
                  </p>
                </div>

                {/* Sub Bullet Details */}
                {benefit.bullets && benefit.bullets.length > 0 && (
                  <ul className="space-y-2 pt-2 border-t border-black/5">
                    {benefit.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-center gap-2 text-[10px] font-mono">
                        <Check className={benefit.isBonus ? "text-black/60 shrink-0" : "text-white/40 shrink-0"} size={11} />
                        <span className={benefit.isBonus ? "text-black/80" : "text-white/70"}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Value Totals Checker */}
        <div id="valuation-calculator-banner" className="p-8 bg-zinc-950 border border-white/10 rounded-[32px] flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-full blur-2xl" />
          
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-mono text-white/45 uppercase tracking-[0.2em] block font-bold">
              Aggregate System Valuation
            </span>
            <h3 className="font-display text-white text-xl font-black uppercase italic tracking-tight">
              Complete Dreams To Castles System
            </h3>
            <p className="text-white/50 text-xs max-w-sm leading-relaxed">
              Includes the live interactive Zoom broadcast, complete visual AI blueprint files, high-converting direct messaging automation templates, and lists of top high-conversion platform directories.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-xs text-white/40 line-through font-mono">
                VALUE $1,764
              </span>
              <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-white/80 tracking-widest uppercase font-bold">
                SAVINGS 98%
              </span>
            </div>
            
            <div className="text-center md:text-right">
              <span className="text-white/40 text-[9px] font-mono block font-bold">YOU PAY TODAY</span>
              <span className="text-6xl font-black italic tracking-tighter text-white block leading-none">
                $27
              </span>
            </div>

            <button
              onClick={onOpenCheckout}
              className="mt-4 w-full md:w-auto px-8 py-4 bg-white hover:bg-white/90 text-black transition-all text-xs font-mono font-bold rounded-xl uppercase tracking-[0.15em] hover:opacity-95 active:scale-95 duration-150"
            >
              Save my seat →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
