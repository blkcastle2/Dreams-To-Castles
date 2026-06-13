import { ModuleItem, BenefitItem } from "./types";

export const CURRICULUM_MODULES: ModuleItem[] = [
  {
    num: "01",
    title: "Your Profitable Idea",
    subtitle: "Identify what people will actually pay you for",
    description: "Most people already have the ingredients for an offer — they just don't know how to position it. We’ll simplify that completely.",
    duration: "~20 min",
    bullets: [
      "The 'Unconscious Competence' framework to extract your hidden skills",
      "Audience-first validation: finding pain points that command high fees",
      "How to position simple everyday lifestyles as monetizable authority",
      "Simplifying your target customer down to a single actionable buyer profile"
    ]
  },
  {
    num: "02",
    title: "Your Digital Offer",
    subtitle: "Package your knowledge & lifestyle simply",
    description: "Learn how to package your knowledge, skills, or experiences into something clear, valuable, and easy to sell online.",
    duration: "~25 min",
    bullets: [
      "No fluff, no complicated multi-page funnels, no corporate jargon",
      "The 'One-Page Offer' formula that customers understand in three seconds",
      "How to price your offer correctly for high volume and high conversion",
      "Designing a high-value curriculum or deliverable framework"
    ]
  },
  {
    num: "03",
    title: "Your Content Strategy",
    subtitle: "Turn views into active buyers",
    description: "Learn how to position your story, content, and personal brand so your audience actually connects and converts.",
    duration: "~20 min",
    bullets: [
      "The Hook-Story-Offer blueprint specifically tuned for short-form video",
      "Authority building: how to sound like an expert without being arrogant",
      "How to write hooks that filter for cash-ready clients instead of general views",
      "Storytelling formulas that create deep trust and urgency of purchase"
    ]
  },
  {
    num: "04",
    title: "Your AI Content System",
    subtitle: "Cinematic AI Video Generation",
    description: "Learn how creators are using leading generative tools to create cinematic AI content and scale faster online.",
    duration: "~15 min",
    bullets: [
      "How to train and render your custom 'AI Twin' for marketing",
      "Generating ultra-realistic background environments without leaving home",
      "Training your visual brand style and aesthetic identity with AI models",
      "High-end visual scripting: writing prompts that produce luxury-level cinematic motion"
    ]
  },
  {
    num: "05",
    title: "Automation & Launch Setup",
    subtitle: "Generate sales automatically via Direct Messaging Systems",
    description: "Learn how to automate your audience and start selling properly online using hands-off tech systems.",
    duration: "~10 min",
    bullets: [
      "Setting up high-converting conversational keywords for DM automation",
      "Creating seamless auto-delivery workflows for guides, PDFs, and links",
      "Lead-capture automations that run 24/7 on your social comments",
      "Choosing your optimal sales portal, hosting platforms, and delivery systems"
    ]
  }
];

export const INCLUDED_BENEFITS: BenefitItem[] = [
  {
    num: "01",
    title: "90-minute live workshop",
    description: "Live Zoom training with John Cassey where we build your digital income blueprint in real time.",
    value: 147
  },
  {
    num: "02",
    title: "Replay access",
    description: "Can’t make it live? You’ll get the full replay to rewatch anytime, anywhere, with lifetime upgrades.",
    value: 77
  },
  {
    num: "03",
    title: "Dreams To Castles Blueprint PDF",
    description: "The exact framework for turning your skills, lifestyle, story, or knowledge into an offer people actually buy.",
    value: 147
  },
  {
    num: "04",
    title: "Content-to-Cash Framework",
    description: "Learn how to turn content into customers using storytelling, positioning, and strategic content flow.",
    value: 297
  },
  {
    num: "05",
    title: "AI Twin Content System",
    description: "Learn how to use premier AI video generators to create high-quality content and build your own AI twin for content creation, marketing, and scaling your brand online.",
    bullets: [
      "How to create realistic AI videos",
      "How to make cinematic content fast",
      "How to train your visual identity/style",
      "How creators are scaling content without filming daily"
    ],
    value: 447
  },
  {
    num: "06",
    title: "Conversational Automation Blueprint",
    description: "Learn how to automate leads, comments, DMs, and customer journeys so or your content works even while you sleep using elite automation structures.",
    bullets: [
      "DM keyword automations",
      "Auto-delivery systems for guides/products",
      "Lead capture workflows",
      "How creators automate sales directly from reels"
    ],
    value: 227
  },
  {
    num: "07",
    title: "Best Platforms to Sell Your Offer",
    description: "Stop overthinking where to start. We'll break down which platform makes the absolute most sense for your business model.",
    bullets: [
      "Compare the leading high-conversion platforms",
      "Compare full-featured suite and community software"
    ],
    value: 147
  },
  {
    num: "BONUS",
    title: "Your Offer",
    description: "Design and validate your high-leverage offer structure directly during the live workshop so you are ready to sell.",
    value: "Priceless",
    isBonus: true
  },
  {
    num: "BONUS",
    title: "AI Prompt Pack",
    description: "Viral hooks, cinematic AI prompts, storytelling formulas, caption frameworks, and content ideas.",
    value: 227,
    isBonus: true
  },
  {
    num: "BONUS",
    title: "Launch Checklist",
    description: "The exact launch checklist to help you stop procrastinating and launch fast, without friction.",
    value: 77,
    isBonus: true
  }
];

export const TESTIMONIALS = [
  {
    quote: "I had ideas for years but no structure. This gave me absolute clarity on my digital product.",
    author: "Lena K.",
    role: "Beauty Educator & Creator",
    achievement: "Launched digital masterclass in 7 days"
  },
  {
    quote: "The AI section alone changed everything. I realized how much faster I could create content and scale online without being on camera every day.",
    author: "Marcus V.",
    role: "Filmmaker & Visual Artist",
    achievement: "Scaled from 0 to 4 AI avatars"
  },
  {
    quote: "I stopped posting random aesthetic reels and finally learned how to make content that actually connects and converts views into premium buyers.",
    author: "Sophia R.",
    role: "Esthetician & Brand Owner",
    achievement: "Generated $4,200 in 2 weeks of automations"
  },
  {
    quote: "The launch systems made everything feel simple. Automated DM keywords deliver products while I sleep.",
    author: "Julian T.",
    role: "Graphic Designer",
    achievement: "Autopilot product delivery"
  }
];

export const TIMEZONES = [
  { city: "New York (EDT)", iana: "America/New_York", time: "8:30 PM", date: "Sun 28 Jun 2026", note: "Live 90 Min" },
  { city: "Atlanta (EDT)", iana: "America/New_York", time: "8:30 PM", date: "Sun 28 Jun 2026", note: "Live 90 Min" },
  { city: "Los Angeles (PDT)", iana: "America/Los_Angeles", time: "5:30 PM", date: "Sun 28 Jun 2026", note: "Afternoon session" },
  { city: "London (BST)", iana: "Europe/London", time: "1:30 AM", date: "Mon 29 Jun 2026", note: "Late night session" },
  { city: "Dubai (GST)", iana: "Asia/Dubai", time: "4:30 AM", date: "Mon 29 Jun 2026", note: "Early morning" },
  { city: "Bangkok (ICT)", iana: "Asia/Bangkok", time: "7:30 AM", date: "Mon 29 Jun 2026", note: "Morning session" },
  { city: "Melbourne (AEST)", iana: "Australia/Melbourne", time: "10:30 AM", date: "Mon 29 Jun 2026", note: "Morning session" }
];
