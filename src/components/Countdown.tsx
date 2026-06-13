import { useState, useEffect } from "react";

// Target time is June 28, 2026 8:30 PM Eastern Time (EDT = UTC-4)
// In UTC time: 2026-06-29T00:30:00Z
const TARGET_TIME = new Date("2026-06-29T00:30:00Z").getTime();

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
    isFinished: false,
  });

  useEffect(() => {
    function updateCountdown() {
      const now = new Date().getTime();
      const diff = TARGET_TIME - now;

      if (diff <= 0) {
        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
          isFinished: true,
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: days.toString().padStart(2, "0"),
        hours: hours.toString().padStart(2, "0"),
        minutes: minutes.toString().padStart(2, "0"),
        seconds: seconds.toString().padStart(2, "0"),
        isFinished: false,
      });
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div id="countdown-container" className="flex flex-col items-center justify-center p-6 bg-[#050505] border border-white/10 rounded-3xl backdrop-blur-md max-w-xl mx-auto my-8">
      <div id="countdown-header" className="text-center mb-6">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-2 font-bold">
          Eastern Time (EDT)
        </span>
        <h4 id="countdown-date-title" className="font-display text-lg font-black uppercase italic tracking-tight text-white">
          Sunday 28 June 2026 · 8:30 PM Eastern
        </h4>
        <p className="text-white/50 text-xs font-mono mt-1">90 minutes live on Zoom · Replay included</p>
      </div>

      <div id="timer-blocks" className="grid grid-cols-4 gap-3 w-full">
        {timeBlocks.map((block, idx) => (
          <div
            key={idx}
            id={`timer-block-${block.label.toLowerCase()}`}
            className="flex flex-col items-center justify-center py-5 bg-black border border-white/10 rounded-2xl"
          >
            <span className="font-sans text-3xl md:text-4xl font-black text-white tracking-tighter italic">
              {block.value}
            </span>
            <span className="text-[9px] uppercase font-mono tracking-[0.15em] text-white/40 mt-2 font-bold">
              {block.label}
            </span>
          </div>
        ))}
      </div>

      {timeLeft.isFinished ? (
        <div id="countdown-live-tag" className="mt-4 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-mono text-green-400 tracking-wider uppercase animate-pulse flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
          Event is Live or Broadcast Replay Active
        </div>
      ) : (
        <div id="countdown-status-enrollment" className="mt-4 px-3 py-1 text-[10px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
          <span>Enrollment Open · Save Your Seat</span>
        </div>
      )}
    </div>
  );
}
