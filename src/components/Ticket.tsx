import React, { useRef, useState } from "react";
import { TicketData } from "../types";
import { Sparkles, QrCode, ArrowRight, Download, Check, ShieldCheck } from "lucide-react";

interface TicketProps {
  ticketData: TicketData | null;
  onOpenCheckout: () => void;
}

export default function Ticket({ ticketData, onOpenCheckout }: TicketProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // 3D parallax hover effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const card = containerRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = (yc - y) / 15;
    const rotateY = (x - xc) / 25;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div id="ticket-section" className="w-full flex flex-col items-center py-20 px-4 border-t border-white/10 bg-[#050505] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl w-full text-center mb-10 relative z-10">
        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/50 block mb-2 font-bold">
          Your Admission Card
        </span>
        <h2 id="ticket-title" className="font-display text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
          {ticketData ? "Your Ticket is Secured" : "Secure Your Seat"}
        </h2>
        <p className="text-white/60 text-sm mt-3 max-w-lg mx-auto leading-relaxed">
          {ticketData
            ? "You are officially registered. Your unique digital pass is generated below. Check your inbox for the official calendar invite and Zoom credentials."
            : "Upon reserving, you'll be issued a unique digital ticket with admission codes, receipt markers, and direct Zoom credentials."}
        </p>
      </div>

      {/* Ticket wrapper with interactive 3D motion */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: "transform 0.1s ease-out",
        }}
        id="ticket-container"
        className="w-full max-w-2xl bg-black border border-white/10 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative group"
      >
        {/* Ticket notch cutouts (left / right tear mark placeholders) */}
        <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#050505] border border-white/10 z-20" />
        <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#050505] border border-white/10 z-20" />

        <div className="grid grid-cols-1 md:grid-cols-4 min-h-[320px]">
          {/* Main Ticket Pass Component (3 columns) */}
          <div className="p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dashed border-white/10 md:col-span-3 relative">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-1 font-bold">
                  Issued by BLKCASTLE
                </span>
                <h3 className="font-display text-2xl font-black uppercase italic tracking-tighter text-white">
                  DREAMS TO CASTLES
                </h3>
                <p className="text-white/40 text-[10px] font-mono mt-1 font-bold">Workshop No. 01 · 2026</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 font-mono text-[9px] font-bold text-white tracking-widest select-none">
                {ticketData ? "ADMIT ONE" : "RESERVE"}
              </div>
            </div>

            {/* Middle Section: User Metadata or Placeholder */}
            <div className="my-8">
              {ticketData ? (
                <div id="ticket-holder-info" className="space-y-4 animate-fade-in text-left">
                  <div>
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block font-bold">
                      TICKET HOLDER
                    </span>
                    <span className="text-xl font-black uppercase text-white block truncate tracking-tight">{ticketData.name}</span>
                    <span className="text-xs font-mono text-white/55 block truncate">{ticketData.email}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block font-bold">
                        ROLE / FOCUS
                      </span>
                      <span className="text-xs font-mono text-white/70 truncate block">{ticketData.profession}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] block font-bold">
                        REGISTERED
                      </span>
                      <span className="text-xs font-mono text-white/70 block">{ticketData.purchasedAt}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div id="ticket-placeholder-info" className="border border-dashed border-white/10 rounded-2xl p-6 text-center bg-white/[0.01]">
                  <p className="text-white/40 text-xs font-mono mb-4">
                    No attendee registered for this ticket slot.
                  </p>
                  <button
                    onClick={onOpenCheckout}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-white/90 transition-colors text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg"
                  >
                    Claim Seat Now <ArrowRight size={12} className="stroke-[3]" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Section: Workshop Schedule */}
            <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 font-mono text-[10px]">
              <div>
                <span className="text-white/40 uppercase block font-bold tracking-wider">Date</span>
                <span className="text-white/80 font-medium whitespace-nowrap">Sun 28 Jun 2026</span>
              </div>
              <div>
                <span className="text-white/40 uppercase block font-bold tracking-wider">Doors</span>
                <span className="text-white/80 font-medium">8:25 PM EDT</span>
              </div>
              <div>
                <span className="text-white/40 uppercase block font-bold tracking-wider">Format</span>
                <span className="text-white/80 font-medium whitespace-nowrap">Live Zoom</span>
              </div>
            </div>
          </div>

          {/* Ticket teardown stub (1 column) */}
          <div className="p-8 bg-white/[0.01] flex flex-col justify-between items-center text-center relative md:col-span-1">
            <div className="w-full flex flex-col justify-between items-center gap-6 h-full">
              <div className="text-center">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 block font-bold">
                  Price
                </span>
                <span className="text-3xl font-black italic tracking-tighter text-white block mt-1">
                  $27
                </span>
                <span className="text-[8px] font-mono text-white/45 block mt-0.5">
                  One-time pay
                </span>
              </div>

              {/* QR / Barcode element */}
              <div className="my-2 p-1.5 bg-white rounded-xl inline-block shadow-inner mx-auto">
                {ticketData ? (
                  <QrCode className="text-black" size={56} />
                ) : (
                  <div className="w-14 h-14 bg-zinc-200 flex items-center justify-center rounded-md border border-zinc-300">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase leading-none font-bold text-center">
                      Locked
                    </span>
                  </div>
                )}
              </div>

              <div className="text-center w-full">
                <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-white/30 block font-bold">
                  C_ID NO.
                </span>
                <span className="text-[10px] font-mono text-white/70 block truncate font-bold mt-1">
                  {ticketData ? ticketData.ticketNumber : "BTC-STUB-00"}
                </span>
                <span className="text-[8px] font-mono text-white/30 block mt-1 uppercase tracking-widest font-bold">
                  NON-TRANSFERABLE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Custom luxury lighting sweep effect on card */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
      </div>

      {/* Post Registration Actions */}
      {ticketData && (
        <div id="ticket-success-panel" className="mt-8 flex flex-col items-center gap-3 animate-fade-in relative z-10 w-full max-w-sm">
          <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-xl py-3 px-4 text-green-400 text-xs font-mono w-full justify-center">
            <ShieldCheck size={16} /> Seat locked under: {ticketData.email}
          </div>
          <button
            onClick={() => {
              // Simulating downloading the PDF ticket
              const element = document.createElement("a");
              const file = new Blob([JSON.stringify(ticketData, null, 2)], { type: "text/plain" });
              element.href = URL.createObjectURL(file);
              element.download = `BLKCASTLE_Ticket_${ticketData.ticketNumber}.txt`;
              document.body.appendChild(element);
              element.click();
              document.body.removeChild(element);
            }}
            className="flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-mono transition-all w-full justify-center uppercase tracking-wider font-bold"
          >
            <Download size={14} /> Download Ticket Receipt
          </button>
        </div>
      )}
    </div>
  );
}
