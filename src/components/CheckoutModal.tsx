import React, { useState } from "react";
import { TicketData } from "../types";
import { X, Shield, CreditCard, Lock, Loader2, Sparkles, AlertCircle } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: TicketData) => void;
}

export default function CheckoutModal({ isOpen, onClose, onSuccess }: CheckoutModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profession, setProfession] = useState("Creator");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [expiry, setExpiry] = useState("12/29");
  const [cvc, setCvc] = useState("•••");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [config, setConfig] = useState({
    paymentMethod: "simulation",
    fanbasisUrl: "https://fanbasis.com/dreams-to-castles",
    stripePublicKeyConfigured: false,
    resendConfigured: false,
  });

  React.useEffect(() => {
    if (isOpen) {
      fetch("/api/config")
        .then((res) => res.json())
        .then((data) => setConfig(data))
        .catch((err) => console.error("Error fetching config:", err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setLoading(true);

    try {
      if (config.paymentMethod === "fanbasis") {
        setLoading(false);
        window.location.href = config.fanbasisUrl;
        return;
      }

      if (config.paymentMethod === "stripe") {
        const res = await fetch("/api/create-checkout-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, profession }),
        });
        const data = await res.json();
        if (data.error) {
          throw new Error(data.error);
        }
        if (data.url) {
          window.location.href = data.url;
          return;
        } else {
          throw new Error("Stripe did not return a checkout session URL.");
        }
      }

      // Simulation mode
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, profession }),
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setLoading(false);
      onSuccess(data.ticket);
      // Client persistence
      localStorage.setItem("dreams_to_castles_ticket", JSON.stringify(data.ticket));
      onClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.message || "An error occurred during registration. Please check your config.");
    }
  };

  const roles = [
    "Creator",
    "Beauty Professional",
    "Filmmaker",
    "Freelancer",
    "Entrepreneur",
    "Other Passion Builder",
  ];

  return (
    <div id="checkout-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div id="checkout-dialog" className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-md w-full overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.05)] relative animate-fade-in my-8">
        {/* Top bar header */}
        <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-950">
          <div>
            <h3 id="checkout-title" className="font-display font-semibold text-lg text-white">
              Secure Checkout
            </h3>
            <p className="text-zinc-500 text-xs font-mono mt-0.5">DREAMS TO CASTLES LIVE</p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white p-1 rounded-lg bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div id="checkout-error" className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono rounded-xl">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {/* Attendee details */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                Your Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Taylor Castle"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black border border-zinc-900 focus:border-zinc-700 hover:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-700 outline-none transition-all font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                Work Email Address
              </label>
              <input
                type="email"
                required
                placeholder="guest@blkcastle.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black border border-zinc-900 focus:border-zinc-700 hover:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-700 outline-none transition-all font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                Primary Creative Role
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {roles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setProfession(role)}
                    className={`text-left px-3 py-2 border rounded-xl font-mono truncate transition-all ${
                      profession === role
                        ? "bg-white text-black border-white"
                        : "bg-black text-zinc-400 border-zinc-900 hover:border-zinc-800"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Details Panel depending on configuration mode */}
          {config.paymentMethod === "stripe" ? (
            <div className="border border-emerald-500/15 rounded-2xl p-4 bg-emerald-500/[0.02] space-y-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold">
                  Stripe Secure Gateway
                </span>
                <div className="flex items-center gap-1.5 text-emerald-500">
                  <CreditCard size={12} />
                  <span className="text-[9px] font-mono font-bold">OFFICIAL CHECKOUT</span>
                </div>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Clicking the button below loads standard Stripe secure card authorization. Your official pass and receipts will be dispatched directly to your inbox post-payment.
              </p>
              <div className="flex justify-between text-xs font-mono border-t border-zinc-900/40 pt-3">
                <span className="text-zinc-500 font-medium">Workshop Seat Fee</span>
                <span className="text-emerald-400 font-bold">$27.00 USD</span>
              </div>
            </div>
          ) : config.paymentMethod === "fanbasis" ? (
            <div className="border border-indigo-500/15 rounded-2xl p-4 bg-indigo-500/[0.02] space-y-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold">
                  Fanbasis Live Checkout
                </span>
                <div className="flex items-center gap-1.5 text-indigo-500">
                  <Sparkles size={12} />
                  <span className="text-[9px] font-mono font-bold">PARTNER REDIRECT</span>
                </div>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                You will be forwarded safely to your premium tickets portal hosted on Fanbasis to finalize your workshop order.
              </p>
              <div className="flex justify-between text-xs font-mono border-t border-zinc-900/40 pt-3">
                <span className="text-zinc-500 font-medium">Workshop Seat Fee</span>
                <span className="text-indigo-400 font-bold">$27.00 USD</span>
              </div>
            </div>
          ) : (
            <div className="border border-zinc-900 rounded-2xl p-4 bg-zinc-950/20 space-y-3 relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  Payment Details (Simulation Mode)
                </span>
                <div className="flex items-center gap-1 text-zinc-600">
                  <CreditCard size={12} />
                  <span className="text-[9px] font-mono">SECURE INTEGRATION</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    disabled
                    value={cardNumber}
                    className="w-full bg-black/60 border border-zinc-900 text-xs font-mono text-zinc-400/90 rounded-xl pl-4 pr-10 py-2 cursor-not-allowed select-none"
                  />
                  <Lock className="absolute right-3.5 top-2.5 text-zinc-600" size={12} />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    disabled
                    value={`Expiry: ${expiry}`}
                    className="w-full bg-black/60 border border-zinc-900 text-xs font-mono text-zinc-400/90 rounded-xl px-3 py-2 cursor-not-allowed select-none"
                  />
                  <input
                    type="text"
                    disabled
                    value={`CVC: ${cvc}`}
                    className="w-full bg-black/60 border border-zinc-900 text-xs font-mono text-zinc-400/90 rounded-xl px-3 py-2 cursor-not-allowed select-none"
                  />
                </div>
              </div>

              <div className="flex justify-between text-xs font-mono border-t border-zinc-900 pt-3">
                <span className="text-zinc-500">Workshop Seat Fee</span>
                <span className="text-white">$27.00 USD</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 justify-center text-[10px] font-mono text-zinc-600">
            <Shield size={12} /> SSL Encrypted. SECURE 256-BIT CHECKSUM.
          </div>

          {/* Checkout Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white text-black hover:bg-zinc-200 transition-colors rounded-xl font-mono text-sm font-semibold flex items-center justify-center gap-2 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                {config.paymentMethod === "stripe" ? "Redirecting to Stripe..." : "Verifying Credentials..."}
              </>
            ) : (
              <>
                <Sparkles size={14} />
                {config.paymentMethod === "stripe" 
                  ? "Launch Stripe Checkout · $27" 
                  : config.paymentMethod === "fanbasis"
                  ? "Forward to Fanbasis Portal · $27"
                  : "Authorize Payment & Claim Seat · $27"}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
