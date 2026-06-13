import React, { useState } from "react";
import { TicketData } from "./types";
import { TESTIMONIALS } from "./data";
import Countdown from "./components/Countdown";
import Ticket from "./components/Ticket";
import Curriculum from "./components/Curriculum";
import TimezonePlanner from "./components/TimezonePlanner";
import WhatIsIncluded from "./components/WhatIsIncluded";
import CheckoutModal from "./components/CheckoutModal";
import BillConfetti from "./components/BillConfetti";
// @ts-ignore
import teacherImage from "./assets/images/regenerated_image_1781125773974.png";
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  X, 
  ArrowUpRight
} from "lucide-react";
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  // --- UI & Modal States ---
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // --- Enrollment Ticket State (synchronized with local storage) ---
  const [securedTicket, setSecuredTicket] = useState<TicketData | null>(null);

  /**
   * Post-purchase or initial load handshake.
   * Pulls URL parameters for successful checkout redirects, caches secured tickets,
   * cleanly resets the URL query parameters, and animates/scrolls to the secured ticket pass.
   */
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentSuccess = params.get("success") === "true";

    if (paymentSuccess) {
      const name = params.get("name") || "";
      const email = params.get("email") || "";
      const profession = params.get("profession") || "Creator";
      
      // Perform backend secure ticket generation after Stripe redirection confirmation
      fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, profession }),
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error(`Registration API failed with status ${res.status}`);
          }
          return res.json();
        })
        .then((data) => {
          if (data.success && data.ticket) {
            setSecuredTicket(data.ticket);
            
            // Cache in local storage to prevent loss of access upon manual refreshes
            localStorage.setItem("dreams_to_castles_ticket", JSON.stringify(data.ticket));
            setShowConfetti(true);
            
            // Clean browser URL history cleanly to hide raw query variables
            window.history.replaceState({}, document.title, window.location.pathname);
            
            // Auto scroll down to showcase the visual ticket pass with celebration feedback
            setTimeout(() => {
              const ticketEl = document.getElementById("ticket-section");
              if (ticketEl) {
                ticketEl.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }, 300);
          }
        })
        .catch((err) => {
          console.error("Stripe payment post-registration synchronization error:", err);
        });
    } else {
      // In normal browsing states, retrieve ticket from local cache if saved
      const saved = localStorage.getItem("dreams_to_castles_ticket");
      if (saved) {
        try {
          const parsedTicket = JSON.parse(saved);
          if (parsedTicket && typeof parsedTicket === "object") {
            setSecuredTicket(parsedTicket);
          }
        } catch (err) {
          // Robustly clean up any corrupt local storage remnants
          localStorage.removeItem("dreams_to_castles_ticket");
        }
      }
    }
  }, []);

  /**
   * Callback for direct modal / custom drawer checkout flows.
   * Invoked upon successful local validation or fake gate, immediately updating UI.
   */
  const handleCheckoutSuccess = (ticket: TicketData) => {
    setSecuredTicket(ticket);
    setShowConfetti(true);
    
    // Smooth scroll down to highlight personalized Ticket section
    setTimeout(() => {
      const ticketEl = document.getElementById("ticket-section");
      if (ticketEl) {
        ticketEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 150);
  };

  return (
    <div id="landing-root" className="min-h-screen bg-[#030303] text-[#fafafa] font-sans selection:bg-white selection:text-black">
      
      {/* Premium Notification Promo Top Bar */}
      <div id="promo-bar" className="w-full bg-zinc-950 border-b border-zinc-900 py-2.5 px-4 text-center text-xs font-mono text-zinc-400 flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-block px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-bold rounded tracking-widest">
          LIMITED LIVE STREAM SEATS
        </span>
        <span>June 28 Workshop registration closing soon.</span>
        <button 
          onClick={() => setIsCheckoutOpen(true)}
          className="text-white underline hover:text-zinc-300 font-semibold inline-flex items-center gap-0.5"
        >
          Grab seat ($27) <ArrowUpRight size={12} />
        </button>
      </div>

      {/* Floating minimalist Navbar */}
      <header id="global-navbar" className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10 py-5 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-white text-lg tracking-[0.2em] uppercase italic">
              BLKCASTLE
            </span>
          </div>

          <nav id="header-actions" className="flex items-center gap-6">
            <a 
              href="#curriculum-section" 
              className="text-xs text-white/50 hover:text-white font-mono uppercase tracking-widest transition-colors font-bold hidden md:block"
            >
              Agenda
            </a>
            <a 
              href="#what-is-included-section" 
              className="text-xs text-white/50 hover:text-white font-mono uppercase tracking-widest transition-colors font-bold hidden md:block"
            >
              Pricing
            </a>
            <a 
              href="#timezone-planner-section" 
              className="text-xs text-white/50 hover:text-white font-mono uppercase tracking-widest transition-colors font-bold hidden md:block"
            >
              Local Time
            </a>

            {securedTicket ? (
              <span id="nav-badge-secured" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono rounded-full font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                Secured
              </span>
            ) : (
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="px-5 py-2.5 bg-white text-black hover:bg-white/90 text-xs font-mono font-bold rounded-xl transition-all uppercase tracking-wider"
              >
                Save My Seat
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* 1. HERO / HEADER SECTION */}
      <section id="hero-banner" className="relative pt-16 pb-24 md:pt-28 md:pb-36 px-6 overflow-hidden border-b border-white/10">
        {/* Abstract futuristic grid background decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1e1e_1px,transparent_1px),linear-gradient(to_bottom,#1e1e1e_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Extreme High Impact Headlines & Highlights */}
            <div className="lg:col-span-7 text-left space-y-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 text-white/80 font-mono text-[9px] tracking-[0.25em] uppercase rounded-full font-bold">
                <Sparkles className="text-white shrink-0" size={10} /> DREAMS TO CASTLES WORKSHOP
              </span>

              <div className="space-y-4">
                <h1 id="hero-main-title" className="font-sans text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter italic mb-4 text-white leading-[0.85] select-all">
                  DREAMS TO <br />
                  <span className="text-white/35">CASTLES</span>
                </h1>
                <p id="hero-subtitle" className="text-lg sm:text-xl md:text-2xl font-black uppercase text-white/80 tracking-wide font-sans italic">
                  A Live Workshop for Creators, Entrepreneurs & Beauty Professionals
                </p>
              </div>

              <p className="text-white/60 font-sans text-base max-w-xl leading-relaxed">
                Turn what you already know into premium digital products, high-leverage content strategies, and repeatable cash income online without needing millions of followers or relying on luck.
              </p>

              {/* Implementation Plan & Details Row */}
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 font-bold">
                    IMPLEMENTATION PLAN
                  </h4>
                  <ul className="space-y-2 text-xs font-mono font-bold text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      Digital Product Idea
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      Monetization Path
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      Launch Blueprint
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 font-bold">
                    TECH STACK INCLUDED
                  </h4>
                  <ul className="space-y-2 text-xs font-mono font-bold text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      Advanced AI Video Synthesis
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      Direct Messaging Automation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                      AI Custom Systems
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Direct Seat Ticket or Quick Register Widget */}
            <div className="lg:col-span-5 w-full">
              <div className="p-6 md:p-8 bg-black/50 border border-white/10 rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.15)] ring-1 ring-white/5 ring-inset backdrop-blur-2xl space-y-6">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 font-bold block">
                      Enrollment Status
                    </span>
                    <span className="text-xs font-mono text-green-400 font-bold uppercase flex items-center gap-2 mt-0.5">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                      Seats Open Now
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 font-bold block">
                      Ticket Access Key
                    </span>
                    <span className="text-lg font-mono font-black text-white italic">
                      $27
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-left">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                    <span className="text-[10px] font-mono text-white/50">Next Broadcast:</span>
                    <span className="text-xs font-mono text-white font-bold uppercase">Sun 28 Jun 2026</span>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                    <span className="text-[10px] font-mono text-white/50">Time:</span>
                    <span className="text-xs font-mono text-white font-bold uppercase">8:30 PM Eastern</span>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                    <span className="text-[10px] font-mono text-white/50">Location:</span>
                    <span className="text-xs font-mono text-white font-bold uppercase">Live Zoom + Replay</span>
                  </div>
                </div>

                {securedTicket ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
                      <span className="text-xs font-mono text-green-400 font-bold block">★ TICKET CONFIRMED ★</span>
                      <p className="text-[11px] text-white/80 font-mono mt-1">Check your receipt down below</p>
                    </div>
                    <button
                      onClick={() => document.getElementById("ticket-section")?.scrollIntoView({ behavior: "smooth" })}
                      className="w-full py-4 bg-white hover:bg-white/90 text-black text-xs font-mono font-bold rounded-2xl uppercase tracking-[0.15em] transition-all"
                    >
                      View Digital Pass ↓
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <button
                      onClick={() => setIsCheckoutOpen(true)}
                      className="w-full py-4 bg-white hover:bg-white/90 text-black text-xs font-mono font-bold rounded-2xl uppercase tracking-[0.15em] hover:opacity-95 active:scale-95 duration-150 shadow-[0_4px_24px_rgba(255,255,255,0.05)]"
                    >
                      Save My Seat →
                    </button>
                    <span className="block text-[9px] text-white/40 font-mono text-center font-bold">
                      ONLY $27 SEAT FEE · ONE-TIME PAYMENT · LIFETIME REPLAY
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SLIDE */}
      <section id="introduction-section" className="w-full py-20 px-6 bg-black max-w-4xl mx-auto relative">
        <div className="space-y-8">
          <div className="space-y-4 text-left">
            <h3 className="font-display text-white text-3xl md:text-4xl font-extrabold uppercase italic tracking-tighter leading-none">
              In this 90-minute live workshop, you'll learn how to turn your skills, lifestyle, experiences, creativity, or knowledge into <span className="text-white/40">digital income online.</span>
            </h3>
            
            <p className="text-white/50 font-sans text-sm font-semibold uppercase tracking-[0.15em] border-l-2 border-white/20 pl-4">
              Without needing millions of followers. Without being “famous.” Without waiting until everything is perfect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div className="space-y-5 text-left">
              <p className="text-white/70 font-sans text-sm leading-relaxed">
                This workshop is for the people who know they're meant for more but keep feeling stuck between ideas, overthinking, survival mode, and inconsistency.
              </p>
              <p className="text-white/70 font-sans text-sm leading-relaxed">
                We're speaking to creators, beauty professionals, filmmakers, entrepreneurs, and freelancers tired of building everyone else's dreams before their own.
              </p>
              <p className="text-white font-sans text-sm font-bold leading-relaxed italic">
                Dreams To Castles is about building something that finally gives you freedom. Not just motivation — direct, repeatable implementation.
              </p>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-[24px] flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono text-white/40 tracking-[0.2em] block uppercase mb-4 font-bold">
                  BY THE END OF THE WORKSHOP, YOU'LL LEAVE WITH:
                </span>
                <ul className="space-y-2.5 text-xs font-mono text-white/80">
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> A digital product or offer idea
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> A validated monetization path
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> Your content direction & hook patterns
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> Complete launch clarity
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> AI systems to scale content with cinematic quality
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-white/50" size={13} /> The raw blueprint to execute
                  </li>
                </ul>
              </div>

              {/* Mini CTA nested */}
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="mt-6 w-full py-3 bg-white hover:bg-white/90 text-black rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all"
              >
                Reserve Seat for $27 →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC COUNTDOWN SECTION */}
      <section id="countdown-block" className="relative w-full border-t border-white/10 bg-black py-4">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-white/40 block mt-8 font-bold">
            LIVE BROADCAST CHRONOLOGY
          </span>
          <h2 className="font-display text-white text-2xl font-black uppercase italic tracking-tight mt-1">
            Workshop starts in
          </h2>
          <Countdown />
        </div>
      </section>

      {/* 4. THE REAL PROBLEM SECTION */}
      <section id="real-problem-section" className="w-full py-20 px-6 border-t border-white/10 bg-[#050505]">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-500 font-bold block">
              The harsh reality
            </span>
            <h2 id="real-problem-heading" className="font-display text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              The Real <span className="text-white/40">Problem</span>
            </h2>
          </div>

          <p className="text-white/70 text-lg text-center font-sans max-w-xl mx-auto leading-relaxed italic">
            "Most people aren't broke because they lack talent. They're broke because they don't understand how to productize their knowledge."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs font-mono">
            {/* Why they stay broke cards */}
            <div className="p-6 bg-white/[0.01] border border-white/10 rounded-2xl space-y-3">
              <span className="text-red-500 font-bold block uppercase tracking-wider">01 / OVERCONSUMPTION</span>
              <p className="text-white/50 font-sans leading-relaxed text-sm">
                They spend years consuming endless courses and listening to podcasts instead of building and launching their own original assets online.
              </p>
            </div>

            <div className="p-6 bg-white/[0.01] border border-white/10 rounded-2xl space-y-3">
              <span className="text-red-500 font-bold block uppercase tracking-wider">02 / THE PERFECT MOMENT LARP</span>
              <p className="text-white/50 font-sans leading-relaxed text-sm">
                They keep waiting for the "perfect moment" or "complete expertise" before telling the world what they do, staying frozen in procrastination.
              </p>
            </div>

            <div className="p-6 bg-white/[0.01] border border-white/10 rounded-2xl space-y-3">
              <span className="text-red-500 font-bold block uppercase tracking-wider">03 / NO LEVERAGE OFFER</span>
              <p className="text-white/50 font-sans leading-relaxed text-sm">
                They built or tried to build a simple audience or portfolio, but they have no real, streamlined offer structure for the audience to buy.
              </p>
            </div>

            <div className="p-6 bg-white/[0.01] border border-white/10 rounded-2xl space-y-3">
              <span className="text-red-500 font-bold block uppercase tracking-wider">04 / COMPLICATING THE PATH</span>
              <p className="text-white/50 font-sans leading-relaxed text-sm">
                They stay trapped in confusion because nobody ever showed them how to package what they know simply, without complex visual funnels or corporate tools.
              </p>
            </div>
          </div>

          <div className="text-center pt-8">
            <p className="text-white/40 font-sans text-sm max-w-md mx-auto italic">
              Some people have skills. Some have stories. Some have influence. Some have ideas. But most never turn it into income.
            </p>
            <p className="text-white font-mono text-xs font-black mt-4 tracking-[0.2em] uppercase">
              ★ Dreams To Castles changes that completely.
            </p>
          </div>
        </div>
      </section>

      {/* 5. THE TL;DR SECTION */}
      <section id="tldr-section" className="w-full py-20 px-6 border-t border-white/10 bg-black">
        <div className="max-w-3xl mx-auto space-y-8 bg-white/[0.01] border border-white/10 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3 text-left">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] font-bold block">
              Time Saver Overview
            </span>
            <h3 id="tldr-heading" className="font-display text-3xl font-black uppercase italic tracking-tighter text-white">
              Event Overview
            </h3>
            <p className="text-white/65 font-sans text-sm">
              Everything you need to know in under 30 seconds:
            </p>
          </div>

          <ul className="space-y-3.5 text-xs md:text-sm font-sans text-white/80 border-t border-white/10 pt-6 text-left">
            {[
              "It’s $27 one-time.",
              "90-minute live workshop on Zoom.",
              "Replay included forever.",
              "Learn how to turn your skills, knowledge, story, lifestyle, or audience into digital income.",
              "Learn how creators are using AI content systems to scale online.",
              "Learn how to build an AI twin using professional cinematic video generation.",
              "Learn how to automate your business with advanced conversational workflows.",
              "Learn where to actually sell your products and offers online.",
              "Perfect for creators, beauty professionals, entrepreneurs, freelancers, influencers, and people ready for more freedom.",
              "Walk away with clarity, structure, and a launch game plan."
            ].map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-white/30 font-mono text-xs mt-0.5 select-none font-bold">•</span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-white/40 font-mono text-[9px] font-bold uppercase tracking-wider">
              No recurring fees • Secure checkout
            </span>
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-all rounded-xl text-xs font-mono font-bold uppercase tracking-wider"
            >
              Grab seat for $27 →
            </button>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE CURRICULUM ACCORDION */}
      <Curriculum />

      {/* 7. DETAILED DELIVERABLES AND BONUSES */}
      <WhatIsIncluded onOpenCheckout={() => setIsCheckoutOpen(true)} />

      {/* 8. WHO THIS IS FOR vs WHO THIS IS NOT FOR */}
      <section id="audience-split" className="w-full py-20 px-6 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono text-white/40 tracking-[0.25em] uppercase font-bold block">
              Vetting parameters
            </span>
            <h2 id="audience-heading" className="font-display text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              Is this <span className="text-white/40 font-black">for you?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Column 1: Who this is for */}
            <div className="p-8 bg-white/[0.01] border border-white/10 rounded-[32px] space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl">
                  <Check size={16} />
                </div>
                <h4 className="font-display font-black uppercase italic tracking-tight text-white text-lg">
                  Who this is for
                </h4>
              </div>

              <ul className="space-y-4 text-xs font-mono text-white/80">
                {[
                  "Beauty professionals tired of trading time for money",
                  "Creators trying to monetize their audience",
                  "Entrepreneurs stuck overthinking",
                  "Filmmakers and photographers wanting recurring income",
                  "Freelancers wanting to package their skills",
                  "People interested in AI content creation",
                  "Anyone tired of survival mode",
                  "Anyone ready to finally build something for themselves"
                ].map((item, index) => (
                  <li key={index} id={`audience-for-item-${index}`} className="flex items-start gap-3">
                    <span className="text-green-500 select-none font-bold mt-0.5">+</span>
                    <span className="leading-relaxed font-sans text-sm text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Who this is NOT for */}
            <div className="p-8 bg-white/[0.01] border border-white/15 rounded-[32px] space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl">
                  <X size={16} />
                </div>
                <h4 className="font-display font-black uppercase italic tracking-tight text-white text-lg">
                  This is NOT for you if...
                </h4>
              </div>

              <ul className="space-y-4 text-xs font-mono text-white/80">
                {[
                  "you want overnight success without effort",
                  "you refuse to learn new systems",
                  "you keep waiting for permission",
                  "you think followers matter more than offers",
                  "you consume constantly but never execute"
                ].map((item, index) => (
                  <li key={index} id={`audience-not-item-${index}`} className="flex items-start gap-3">
                    <span className="text-red-500 select-none font-bold mt-0.5">-</span>
                    <span className="leading-relaxed font-sans text-sm text-white/50">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 text-center font-mono text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">
                ⚠ This workshop is for builders.
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 9. TESTIMONIALS & EVIDENCE WALL */}
      <section id="proof-wall" className="w-full py-20 px-6 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono text-white/40 tracking-[0.2em] block uppercase font-bold">
              STUDENT FEEDBACK & VERIFIED SUCCESS
            </span>
            <h2 id="proof-heading" className="font-display text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              Proof This <span className="text-white/40">Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                id={`testimonial-card-${idx}`}
                className="p-8 bg-white/[0.01] border border-white/10 rounded-[32px] space-y-4 flex flex-col justify-between text-left"
              >
                <div className="space-y-2">
                  <span className="text-white text-xs font-mono font-bold tracking-widest block mb-2">★★★★★</span>
                  <p className="text-white font-sans text-sm md:text-base leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-white block uppercase tracking-tight">{t.author}</span>
                    <span className="text-[10px] font-mono text-white/40 block mt-0.5 uppercase tracking-wider font-bold">{t.role}</span>
                  </div>
                  <span className="bg-white/5 border border-white/10 rounded px-2.5 py-1 text-[9px] font-mono text-white/60 font-bold tracking-widest">
                    {t.achievement}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. INTERACTIVE DIGITAL TICKET COMPONENT */}
      <Ticket 
        ticketData={securedTicket} 
        onOpenCheckout={() => setIsCheckoutOpen(true)} 
      />

      {/* 11. INTERNATIONAL TIMEZONE CONVERSION TIMELINE */}
      <TimezonePlanner />

      {/* 12. MEET THE TEACHER BIO */}
      <section id="teacher-bio" className="w-full py-20 px-6 border-t border-white/10 bg-black relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/[0.01] rounded-full blur-2xl" />
        
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 bg-white/[0.01] border border-white/10 rounded-[32px] p-8 md:p-12">
            
            {/* Visual avatar slot */}
            <div className="w-48 h-64 rounded-2xl bg-[#090909] border border-white/10 shrink-0 select-none relative overflow-hidden shadow-lg">
              <img 
                src={teacherImage} 
                alt="John Cassey" 
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400";
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block leading-none font-bold">
                  Founder · BLKCASTLE
                </span>
                <h4 id="teacher-name" className="font-display font-extrabold uppercase italic tracking-tight text-white text-xl mt-1">
                  Meet Your Teacher: John Cassey
                </h4>
              </div>

              <div className="text-white/60 text-sm font-sans space-y-3 leading-relaxed">
                <p>
                  For years, I’ve helped creators, beauty professionals, and entrepreneurs build brands, content systems, websites, digital products, and sustainable online income streams.
                </p>
                <p>
                  I’ve watched talented people stay stuck for years simply because they lacked clarity, didn’t know how to package themselves simply, overcomplicated the process, or kept waiting instead of building.
                </p>
              </div>

              <div className="p-4 bg-white/[0.01] border border-white/10 rounded-xl space-y-1 font-mono text-[10px] text-white/50 text-left">
                <span className="text-white/70 font-bold block uppercase tracking-wide mb-1">JOHN CASSEY'S CORE PRINCIPLE:</span>
                <div>• Most people don't need more followers. They need a real offer, systems, and automation.</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 13. FINAL CALL TO ACTION / FOOTER */}
      <section id="final-cta" className="w-full py-24 px-6 border-t border-white/10 bg-black text-center relative overflow-hidden">
        {/* Visual geometric Castle lines background decoration */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-8 relative z-10">
          
          <div className="space-y-3">
            <h2 id="final-cta-heading" className="font-display text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
              You don't need another year of <span className="text-white/45">“thinking about it.”</span>
            </h2>
            <p className="text-white/50 font-display text-lg sm:text-xl font-bold uppercase tracking-widest">
              You need to build.
            </p>
          </div>

          <p className="text-white/60 font-sans text-sm max-w-md mx-auto leading-relaxed">
            90 minutes could completely change your direction. Stop overanalyzing, claim your ticket, and secure the operational cash blueprints.
          </p>

          <div className="p-4 bg-white/[0.01] border border-white/10 rounded-2xl inline-block font-mono text-xs">
            <span className="text-white/40 uppercase tracking-wider font-bold">ONE-TIME FEE:</span>{" "}
            <span className="text-white font-bold">$27 USD</span>{" "}
            <span className="text-white/40 block sm:inline sm:ml-2">· Replay & Blueprint Access included</span>
          </div>

          <div>
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:bg-white/90 transition-all text-xs font-mono font-bold rounded-2xl uppercase tracking-[0.15em] shadow-xl"
            >
              Save Your Seat Now <ArrowRight size={14} className="stroke-[3]" />
            </button>
          </div>

          <div className="pt-12 border-t border-white/10 text-white/30 space-y-2">
            <span className="font-display font-black text-sm text-white/50 tracking-[0.25em] uppercase block italic">
              DREAMS TO CASTLES
            </span>
            <p className="text-[10px] font-mono uppercase tracking-wider font-bold">
              © {new Date().getFullYear()} BLKCASTLE. All rights reserved. Built with premium custom systems.
            </p>
          </div>

        </div>
      </section>

      {/* 13. BILL CONFETTI OVERLAY */}
      <BillConfetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* 14. CHECKOUT MODAL DRAWER PORTAL */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        onSuccess={handleCheckoutSuccess} 
      />

      {/* 15. VERCEL SPEED INSIGHTS */}
      <SpeedInsights />

    </div>
  );
}
