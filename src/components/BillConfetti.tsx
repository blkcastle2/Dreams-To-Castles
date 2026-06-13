import React, { useEffect, useRef } from "react";

interface BillConfettiProps {
  isActive: boolean;
  onComplete?: () => void;
}

interface Bill {
  x: number;
  y: number;
  width: number;
  height: number;
  vy: number;
  vx: number;
  rotation: number;
  rotationSpeed: number;
  pitch: number;
  pitchSpeed: number;
  yaw: number;
  yawSpeed: number;
  sway: number;
  swaySpeed: number;
  swayOffset: number;
  opacity: number;
}

export default function BillConfetti({ isActive, onComplete }: BillConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const billsRef = useRef<Bill[]>([]);
  const animationFrameIdRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    if (isActive && !activeRef.current) {
      activeRef.current = true;
      initBills();
      startAnimation();

      // Automatically fade and wrap up after 6.5 seconds
      const timer = setTimeout(() => {
        activeRef.current = false;
        if (onComplete) onComplete();
      }, 6500);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isActive]);

  const initBills = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const count = 45; // Subtle but satisfying quantity
    const newBills: Bill[] = [];

    for (let i = 0; i < count; i++) {
      const width = 68; // US Bill proportions (2.4:1)
      const height = 29;
      newBills.push({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height - 30,
        width,
        height,
        vy: 1.5 + Math.random() * 2, // Realistic tumbling speed
        vx: -1 + Math.random() * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.02 + Math.random() * 0.04,
        pitch: Math.random() * Math.PI,
        pitchSpeed: 0.01 + Math.random() * 0.03,
        yaw: Math.random() * Math.PI,
        yawSpeed: 0.02 + Math.random() * 0.05,
        sway: 0,
        swaySpeed: 0.02 + Math.random() * 0.02,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: 0, // Fade-in at start
      });
    }

    billsRef.current = newBills;
  };

  const startAnimation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeBills = 0;
      const bills = billsRef.current;

      for (let i = 0; i < bills.length; i++) {
        const bill = bills[i];

        // Physics calculations
        bill.y += bill.vy;
        
        // Sway movement (wind buoyancy)
        bill.swayOffset += bill.swaySpeed;
        const drift = Math.sin(bill.swayOffset) * 1.5;
        bill.x += bill.vx + drift;

        // Tumble rotations
        bill.rotation += bill.rotationSpeed;
        bill.pitch += bill.pitchSpeed;
        bill.yaw += bill.yawSpeed;

        // Graceful fade-in/fade-out
        if (activeRef.current && bill.opacity < 1) {
          bill.opacity += 0.05;
        } else if (!activeRef.current) {
          bill.opacity -= 0.02; // Slow finish
        }

        // Clip/reset bills when off bottom, wrapping gently if animation is fully active
        if (bill.y > canvas.height + 40) {
          if (activeRef.current) {
            bill.y = -50;
            bill.x = Math.random() * canvas.width;
            bill.vy = 1.5 + Math.random() * 2;
          }
        }

        if (bill.opacity > 0) {
          activeBills++;
          drawBill(ctx, bill);
        }
      }

      if (activeBills > 0 || activeRef.current) {
        animationFrameIdRef.current = requestAnimationFrame(updateAndDraw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animationFrameIdRef.current = requestAnimationFrame(updateAndDraw);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  };

  const drawBill = (ctx: CanvasRenderingContext2D, bill: Bill) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, bill.opacity));

    // Place the bill in 2D space
    ctx.translate(bill.x, bill.y);
    ctx.rotate(bill.rotation);

    // Apply simulated 3D folding/spinning scales
    const scaleX = Math.cos(bill.yaw);
    const scaleY = Math.cos(bill.pitch);
    ctx.scale(scaleX, scaleY);

    // A. Clean, crisp bill background: modern $100 blue-face currency tint
    // Color tint represents the signature security blue watercolor wash of Series 2009+ bills
    ctx.fillStyle = "#afd6e4"; // signature light-blue US currency tint
    ctx.fillRect(-bill.width / 2, -bill.height / 2, bill.width, bill.height);

    // B. Security borders: soft dark blue-green line
    ctx.strokeStyle = "rgba(45, 95, 115, 0.4)";
    ctx.lineWidth = 1;
    ctx.strokeRect(-bill.width / 2 + 1.5, -bill.height / 2 + 1.5, bill.width - 3, bill.height - 3);

    // C. The iconic deep-blue 3D Security Ribbon running vertically down slightly right of center
    const ribbonX = bill.width * 0.12; // slightly to the right of the center oval
    ctx.fillStyle = "rgba(30, 144, 255, 0.85)"; // vibrant 3D security ribbon blue
    ctx.fillRect(ribbonX, -bill.height / 2 + 1.5, 3.5, bill.height - 3);

    // D. Circular center profile portrait placeholder (representing Benjamin Franklin, shifted left)
    ctx.fillStyle = "rgba(40, 85, 105, 0.35)"; // darker vignette tint
    ctx.beginPath();
    ctx.ellipse(
      -bill.width * 0.1, // shifted left of center
      0, 
      8, // radiusX
      10, // radiusY
      0, 0, Math.PI * 2
    );
    ctx.fill();

    // E. Gold inkwell / 100 details inside corners
    ctx.fillStyle = "rgba(10, 60, 45, 0.55)"; // currency green-slate ink
    ctx.font = "bold 5.5px monospace";
    
    // Bottom-right '100'
    ctx.fillText("100", bill.width / 2 - 13, bill.height / 2 - 4);
    // Top-left '100'
    ctx.fillText("100", -bill.width / 2 + 3, -bill.height / 2 + 8);

    // Metallic color-shifting bell/inkwell placeholder (orange/gold on real $100s)
    ctx.fillStyle = "rgba(180, 130, 40, 0.7)";
    ctx.beginPath();
    ctx.arc(-bill.width * 0.1 + 12, 4, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
    />
  );
}
