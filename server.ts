import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import dotenv from "dotenv";
import Stripe from "stripe";
import { Resend } from "resend";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Stripe Client
let stripeClient: Stripe | null = null;
function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured in environment variables.");
  }
  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }
  return stripeClient;
}

// Lazy-loaded Resend Client
let resendClient: Resend | null = null;
function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured in environment variables.");
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

// Lazy-loaded Nodemailer Gmail SMTP Client
let gmailTransporter: any = null;
function getGmailTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not configured in environment variables.");
  }
  if (!gmailTransporter) {
    gmailTransporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });
  }
  return gmailTransporter;
}

// 1. App Configuration API Endpoint
app.get("/api/config", (req, res) => {
  const stripeKeyPresent = !!process.env.STRIPE_SECRET_KEY;
  const resendKeyPresent = !!process.env.RESEND_API_KEY;
  const gmailKeyPresent = !!process.env.GMAIL_USER && !!process.env.GMAIL_APP_PASSWORD;
  
  // Decide the optimal payment method:
  // If Stripe Secret Key is present, upgrade to Live Stripe Checkouts by default (unless simulation/fanbasis is explicitly locked in).
  let paymentMethod = process.env.PAYMENT_METHOD || "simulation";
  if (stripeKeyPresent && paymentMethod !== "simulation" && paymentMethod !== "fanbasis") {
    paymentMethod = "stripe";
  } else if (stripeKeyPresent && !process.env.PAYMENT_METHOD) {
    paymentMethod = "stripe";
  }

  res.json({
    paymentMethod,
    fanbasisUrl: process.env.FANBASIS_CHECKOUT_URL || "https://fanbasis.com/dreams-to-castles",
    stripePublicKeyConfigured: stripeKeyPresent,
    resendConfigured: resendKeyPresent || gmailKeyPresent,
  });
});

// 2. Stripe checkout session endpoint
app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { name, email, profession } = req.body;
    if (!name || !email) {
       res.status(400).json({ error: "Missing required fields: name and email" });
       return;
    }

    const host = req.get("host");
    const protocol = req.secure || req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    const origin = `${protocol}://${host}`;

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "BLKCASTLE: DREAMS TO CASTLES - Workshop Live Seat",
              description: "Workshop No. 01 - Sun 28 Jun 2026. Turn what you already know into digital income.",
            },
            unit_amount: 2700, // $27.00
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: email,
      success_url: `${origin}/?success=true&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&profession=${encodeURIComponent(profession)}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?cancelled=true`,
    });

    res.json({ url: session.url });
  } catch (err: any) {
    console.error("Stripe Session Creation failure:", err);
    res.status(500).json({ error: err.message || "Failed to initiate payment session with Stripe" });
  }
});

// 3. Register Admissions and fire email notification
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, profession } = req.body;
    if (!name || !email) {
       res.status(400).json({ error: "Missing required guest fields" });
       return;
    }

    const ticketNumber = `BTC-${Math.floor(10000 + Math.random() * 90000)}-01`;
    const dateFormatted = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    const isResendActive = !!process.env.RESEND_API_KEY;
    const isGmailActive = !!process.env.GMAIL_USER && !!process.env.GMAIL_APP_PASSWORD;
    let emailSent = false;
    let emailError: string | null = null;
    let emailProvider: "resend" | "gmail" | "none" = "none";

    const emailSubject = "★ YOUR SEAT IS SECURED: DREAMS TO CASTLES ★";
    const emailHtml = `
      <div style="background-color: #000000; color: #ffffff; font-family: 'Courier New', Courier, monospace; padding: 40px; text-align: center; border: 1px solid #222222; border-radius: 20px; max-width: 600px; margin: 0 auto;">
        <span style="font-size: 10px; letter-spacing: 0.25em; color: rgba(255, 255, 255, 0.4); text-transform: uppercase; font-weight: bold;">ISSUED BY BLKCASTLE</span>
        <h1 style="font-style: italic; font-weight: 900; letter-spacing: -0.05em; margin: 15px 0; font-size: 30px; text-transform: uppercase;">DREAMS TO CASTLES</h1>
        <p style="color: rgba(255, 255, 255, 0.4); font-size: 11px; margin-top: -5px; font-weight: bold;">WORKSHOP NO. 01 &middot; 2026</p>
        
        <div style="margin: 35px 0; border: 1px dashed rgba(255, 255, 255, 0.15); border-radius: 16px; padding: 30px; text-align: left; background-color: #030303;">
          <p style="font-size: 9px; letter-spacing: 0.25em; color: rgba(255, 255, 255, 0.4); margin: 0 0 5px 0; font-weight: bold;">OFFICIAL ADMISSIONS PASS</p>
          <p style="font-size: 22px; font-weight: 900; margin: 0 0 4px 0; color: #ffffff; text-transform: uppercase; letter-spacing: -0.02em;">${name}</p>
          <p style="font-size: 12px; color: rgba(255, 255, 255, 0.6); margin: 0 0 25px 0; font-family: monospace;">${email}</p>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 12px; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 15px;">
            <tr>
              <td style="color: rgba(255, 100, 100, 0.8); font-weight: bold; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">ROLE / FOCUS</td>
              <td style="color: #ffffff; text-align: right; font-weight: bold; text-transform: uppercase; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">${profession}</td>
            </tr>
            <tr>
              <td style="color: rgba(255, 255, 255, 0.4); padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">BROADCAST DATE</td>
              <td style="color: #ffffff; text-align: right; font-weight: bold; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">Sun 28 Jun 2026</td>
            </tr>
            <tr>
              <td style="color: rgba(255, 255, 255, 0.4); padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">DOORS TIME</td>
              <td style="color: #ffffff; text-align: right; font-weight: bold; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">8:25 PM EDT</td>
            </tr>
            <tr>
              <td style="color: rgba(255, 255, 255, 0.4); padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">FORMAT</td>
              <td style="color: #ffffff; text-align: right; font-weight: bold; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">Live on Zoom</td>
            </tr>
            <tr>
              <td style="color: rgba(255, 255, 255, 0.4); padding: 8px 0;">C_ID STUB NO.</td>
              <td style="color: #ffffff; text-align: right; font-family: monospace; font-weight: bold; padding: 8px 0;">${ticketNumber}</td>
            </tr>
          </table>
        </div>
        
        <p style="font-size: 13px; color: rgba(255, 255, 255, 0.7); line-height: 1.6; text-align: left; margin: 25px 0;">
          Your seat is officially locked! A calendar invitation, link to the live stream connection, and pre-workshop homework tasks will be dispatched to this email address 24 hours prior to stream start.
        </p>
        <p style="font-size: 13px; color: #ffffff; font-weight: bold; line-height: 1.6; text-align: left; font-style: italic;">
          The era of thinking about it is over. It is time to execute.
        </p>
        
        <hr style="border: 0; border-top: 1px solid rgba(255, 255, 255, 0.1); margin: 30px 0;" />
        <span style="font-size: 9px; color: rgba(255, 255, 255, 0.3); letter-spacing: 0.2em; font-weight: bold;">BLKCASTLE &copy; 2026. ALL RIGHTS RESERVED.</span>
      </div>
    `;

    if (isGmailActive) {
      try {
        const mailer = getGmailTransporter();
        const fromEmail = process.env.NOTIFICATION_EMAIL_FROM || `BLKCASTLE <${process.env.GMAIL_USER}>`;
        
        await mailer.sendMail({
          from: fromEmail,
          to: email,
          subject: emailSubject,
          html: emailHtml,
        });
        emailSent = true;
        emailProvider = "gmail";
      } catch (err: any) {
        console.error("Gmail SMTP delivery failed:", err);
        emailError = err.message || "Failed to dispatch via Gmail SMTP transporter";
      }
    } else if (isResendActive) {
      try {
        const resend = getResend();
        const fromEmail = process.env.NOTIFICATION_EMAIL_FROM || "BLKCASTLE <onboarding@resend.dev>";
        
        await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: emailSubject,
          html: emailHtml,
        });
        emailSent = true;
        emailProvider = "resend";
      } catch (err: any) {
        console.error("Resend delivery failed:", err);
        emailError = err.message || "Failed to dispatch via Resend API";
      }
    } else {
      console.log(`[Email Simulation] Real-time email credentials missing. Simulated dispatch to: ${email}`);
    }

    res.json({
      success: true,
      ticket: {
        id: Math.random().toString(36).substring(2, 11),
        name,
        email,
        profession,
        purchasedAt: dateFormatted,
        ticketNumber,
      },
      emailSent,
      emailError,
      emailProvider,
    });

  } catch (error: any) {
    console.error("User registration failed:", error);
    res.status(500).json({ error: error.message || "Server registration error" });
  }
});

// Serve frontend assets & enable Vite server middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BLKCASTLE Server] Running full-stack environment on port ${PORT}`);
  });
}

startServer();
