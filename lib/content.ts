import { Code2, Megaphone, LineChart, Share2 } from "lucide-react";

/**
 * HOME PAGE CONTENT
 * ------------------
 * Placeholder copy is realistic and industry-appropriate so the page
 * looks finished — swap freely. Anything you should personally review
 * before launch is marked PLACEHOLDER.
 */

export const services = [
  {
    slug: "web-app-development",
    icon: Code2,
    title: "Web & App Development",
    summary:
      "Custom websites and mobile apps engineered for speed, scale, and conversion — from marketing sites to full product builds.",
  },
  {
    slug: "meta-ads",
    icon: Megaphone,
    title: "Meta Ads",
    summary:
      "Facebook & Instagram campaign strategy, creative, and media buying built around measurable return on ad spend.",
  },
  {
    slug: "data-analytics",
    icon: LineChart,
    title: "Data & Business Analytics",
    summary:
      "Dashboards and reporting pipelines that turn scattered data into decisions your team can act on daily.",
  },
  {
    slug: "social-media",
    icon: Share2,
    title: "Social Media Administration",
    summary:
      "Day-to-day content, community management, and reporting so your channels stay active without eating your time.",
  },
] as const;

// PLACEHOLDER: swap `tone` tiles for real project photography/screenshots —
// see components/sections/PortfolioPreview.tsx for where an <Image> would go
export const portfolioPreview = [
  {
    title: "NorthPeak Retail — headless storefront rebuild",
    category: "Web & App Development",
    stat: "+42% checkout conversion",
    tone: "from-primary-800 via-primary-950 to-ink-950",
  },
  {
    title: "Bramwell Fitness — Meta Ads scale-up",
    category: "Meta Ads",
    stat: "3.8x return on ad spend",
    tone: "from-primary-700 via-ink-500 to-ink-950",
  },
  {
    title: "Ferro Logistics — operations analytics dashboard",
    category: "Data & Business Analytics",
    stat: "6 hrs/week saved on reporting",
    tone: "from-primary-900 via-primary-950 to-black",
  },
] as const;

// PLACEHOLDER: replace with real client testimonials before launch
export const testimonials = [
  {
    quote:
      "Solvenyse rebuilt our storefront in six weeks and our checkout conversion jumped almost overnight. They actually explained the tradeoffs instead of just shipping.",
    name: "Priya Menon",
    role: "Head of E-commerce, NorthPeak Retail",
  },
  {
    quote:
      "Our Meta Ads spend was flat for a year before we brought Solvenyse in. Within a quarter our return on ad spend nearly quadrupled.",
    name: "Daniel Okafor",
    role: "Marketing Director, Bramwell Fitness",
  },
  {
    quote:
      "We finally have one dashboard instead of six spreadsheets. The analytics team set it up to update itself, which is exactly what we needed.",
    name: "Laura Fischer",
    role: "Operations Lead, Ferro Logistics",
  },
  {
    quote:
      "They handle our social calendar end to end and still loop us in on strategy every month. It feels like an in-house team, not an agency.",
    name: "Marcus Webb",
    role: "Founder, Cedarline Coffee Co.",
  },
] as const;

// PLACEHOLDER: swap for real client logo files
export const clientLogos = [
  "NorthPeak",
  "Bramwell",
  "Ferro",
  "Cedarline",
  "Hartley & Co",
  "Vantage Point",
  "Rivermark",
  "Alder Group",
] as const;

/**
 * FULL SERVICE DETAILS (Services page)
 */
export const fullServices = [
  {
    slug: "web-app-development",
    icon: Code2,
    title: "Web & App Development",
    description:
      "We design and build websites and mobile apps that are fast, easy to maintain, and built to convert — not just look good in a portfolio.",
    included: [
      "Custom website design & development (marketing sites, e-commerce, web apps)",
      "iOS & Android app development, including cross-platform builds",
      "API integrations, CMS setup, and third-party tooling",
      "Performance optimization, accessibility, and QA testing",
      "Ongoing maintenance and feature support after launch",
    ],
  },
  {
    slug: "meta-ads",
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "We plan, launch, and optimize Facebook & Instagram ad campaigns around a target you actually care about — leads, sales, or app installs.",
    included: [
      "Campaign strategy and audience research",
      "Ad creative direction, copywriting, and A/B testing",
      "Pixel/Conversions API setup and tracking hygiene",
      "Daily budget & bid management with weekly optimization",
      "Monthly performance reporting with clear next steps",
    ],
  },
  {
    slug: "data-analytics",
    icon: LineChart,
    title: "Data & Business Analytics",
    description:
      "We connect your data sources into dashboards and reports your team will actually open, so decisions stop relying on gut feel.",
    included: [
      "Data pipeline setup connecting your existing tools",
      "Custom dashboards for sales, marketing, or operations",
      "KPI definition workshops with stakeholders",
      "Automated weekly/monthly reporting",
      "Ad-hoc analysis for specific business questions",
    ],
  },
  {
    slug: "social-media",
    icon: Share2,
    title: "Social Media Administration & Handling",
    description:
      "We run the day-to-day of your social channels — content, scheduling, replies — so your presence stays consistent without taking your time.",
    included: [
      "Monthly content calendar planning across platforms",
      "Graphic design and short-form video editing",
      "Community management and comment/DM responses",
      "Hashtag, caption, and posting-time strategy",
      "Monthly analytics recap with what to try next",
    ],
  },
] as const;

/**
 * ABOUT PAGE CONTENT
 */
// PLACEHOLDER: replace with your real story once you're ready
export const companyStory = {
  mission:
    "To give growing businesses the same quality of software, marketing, and data work that larger companies take for granted — without the overhead of managing four separate vendors.",
  vision:
    "To be the technology partner founders call first, from their first landing page to the systems that run a company at scale.",
  story:
    "Solvenyse Technologies started with a simple observation: most small and mid-sized businesses were stitching together freelancers for their website, a separate agency for ads, and nobody at all for their data. We built Solvenyse to close that gap — one team that can design a product, run the campaign that sells it, and show you the numbers that prove it worked.",
};

// PLACEHOLDER: replace with real core values copy
export const coreValues = [
  {
    title: "Ship, then improve",
    description:
      "We favor working software and live campaigns over long planning cycles — then iterate from real data.",
  },
  {
    title: "Numbers over opinions",
    description:
      "Every recommendation is tied to a metric. If we can't measure it, we say so upfront.",
  },
  {
    title: "Direct communication",
    description:
      "You talk to the people doing the work, not an account manager relaying messages.",
  },
  {
    title: "Built to last",
    description:
      "We write code and set up systems the next developer — or the next us — can actually maintain.",
  },
] as const;

// PLACEHOLDER: replace with real team members, photos, and roles
export const teamMembers = [
  { name: "S. Mohammed Yaaseen", role: "Founder & CEO" },
  { name: "Aisha Ram", role: "Lead Product Engineer" },
  { name: "Karthik Suresh", role: "Performance Marketing Lead" },
  { name: "Meera Nair", role: "Data & Analytics Lead" },
] as const;

// PLACEHOLDER: replace with your real milestones
export const milestones = [
  { year: "2022", title: "Solvenyse founded", description: "Started as a two-person web development shop." },
  { year: "2023", title: "Added performance marketing", description: "Launched the Meta Ads practice after client demand." },
  { year: "2024", title: "Analytics practice launched", description: "Built our first internal dashboard product, then opened it up to clients." },
  { year: "2025", title: "Social media desk opens", description: "Started managing full social calendars for retained clients." },
  { year: "2026", title: "180+ projects delivered", description: "Crossed 180 completed engagements across all four services." },
] as const;

/**
 * PORTFOLIO PAGE CONTENT
 */
export type PortfolioCategory =
  | "Web/App"
  | "Ads"
  | "Analytics"
  | "Social Media";

// PLACEHOLDER: swap `tone` tiles for real project screenshots
export const portfolioProjects: {
  title: string;
  category: PortfolioCategory;
  description: string;
  stat: string;
  tone: string;
}[] = [
  {
    title: "NorthPeak Retail — headless storefront rebuild",
    category: "Web/App",
    description:
      "Migrated a legacy storefront to a headless Next.js build, cutting page load time in half.",
    stat: "+42% checkout conversion",
    tone: "from-primary-800 via-primary-950 to-ink-950",
  },
  {
    title: "Solace Health — patient booking app",
    category: "Web/App",
    description:
      "A cross-platform booking app that syncs with the clinic's existing scheduling system.",
    stat: "3,200+ bookings in 90 days",
    tone: "from-primary-700 via-ink-500 to-ink-950",
  },
  {
    title: "Bramwell Fitness — Meta Ads scale-up",
    category: "Ads",
    description:
      "Rebuilt campaign structure and creative testing process for a multi-location gym chain.",
    stat: "3.8x return on ad spend",
    tone: "from-primary-900 via-primary-950 to-black",
  },
  {
    title: "Cedarline Coffee Co. — local awareness campaign",
    category: "Ads",
    description:
      "Hyper-local Instagram campaign to drive foot traffic across three new store openings.",
    stat: "-31% cost per store visit",
    tone: "from-primary-800 via-ink-400 to-ink-950",
  },
  {
    title: "Ferro Logistics — operations analytics dashboard",
    category: "Analytics",
    description:
      "Consolidated fleet and warehouse data into one live dashboard for the ops team.",
    stat: "6 hrs/week saved on reporting",
    tone: "from-primary-900 via-primary-950 to-black",
  },
  {
    title: "Hartley & Co — sales pipeline reporting",
    category: "Analytics",
    description:
      "Automated a monthly sales report that used to take one analyst two full days.",
    stat: "Reporting time cut by 90%",
    tone: "from-primary-700 via-primary-950 to-ink-950",
  },
  {
    title: "Vantage Point — social channel management",
    category: "Social Media",
    description:
      "Full content calendar and community management across Instagram and LinkedIn.",
    stat: "+65% follower growth in 6 months",
    tone: "from-primary-800 via-ink-500 to-ink-950",
  },
  {
    title: "Rivermark Realty — Instagram relaunch",
    category: "Social Media",
    description:
      "Repositioned a dormant real-estate Instagram account around listing videos and local content.",
    stat: "4x average post engagement",
    tone: "from-primary-900 via-ink-400 to-black",
  },
  {
    title: "Alder Group — internal tools dashboard",
    category: "Web/App",
    description:
      "An internal web app replacing a spreadsheet-based workflow for a 40-person operations team.",
    stat: "12 hrs/week saved across the team",
    tone: "from-primary-700 via-ink-500 to-black",
  },
];

/**
 * CAREERS PAGE CONTENT
 */
// PLACEHOLDER: replace with real open roles, or remove entries if none are open
export const openPositions = [
  {
    title: "Frontend Developer (Next.js)",
    location: "Remote / Madurai, IN",
    type: "Full-time",
  },
  {
    title: "Meta Ads Specialist",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Data Analyst",
    location: "Madurai, IN",
    type: "Full-time",
  },
] as const;

/**
 * BLOG / INSIGHTS CONTENT
 */
// PLACEHOLDER: replace with real posts. `content` is an array of paragraphs
// so the post template can render them without extra markdown parsing.
export const blogPosts = [
  {
    slug: "signs-your-website-is-costing-you-leads",
    title: "5 signs your website is costing you leads",
    excerpt:
      "Slow load times and confusing navigation don't just annoy visitors — they quietly drain your pipeline. Here's what to check first.",
    date: "2026-05-12",
    category: "Web & App Development",
    content: [
      "Most businesses find out their website is underperforming from a drop in leads, not from the website itself. By the time the numbers move, the problem has usually been there for months.",
      "The most common culprit is page speed. A storefront or landing page that takes more than three seconds to load loses a meaningful share of visitors before they see anything at all — and that's before you account for mobile connections, which are often slower than what you tested on.",
      "The second is navigation that makes sense to the person who built it but not to a first-time visitor. If someone can't find your pricing, your contact form, or your core offer within two clicks, most will leave rather than search for it.",
      "Forms are the third leak. Long forms, unclear error messages, and fields that reset when validation fails all quietly push people away right at the moment they were ready to convert.",
      "The fix isn't always a full rebuild. Often it's a focused audit — page speed, mobile layout, form friction, and a clear path to your main call to action — followed by targeted fixes. That's usually where we start with new web clients before proposing anything bigger.",
    ],
  },
  {
    slug: "meta-ads-budget-mistakes",
    title: "The Meta Ads budget mistake we see most often",
    excerpt:
      "Turning campaigns on and off based on short-term results resets the algorithm's learning phase — and usually costs more than it saves.",
    date: "2026-04-28",
    category: "Meta Ads",
    content: [
      "When a campaign looks slow after a couple of days, the instinct is to pause it and try something else. That instinct is usually the most expensive decision in the account.",
      "Meta's delivery system needs a learning phase — roughly 50 conversion events per ad set — before it can optimize efficiently. Pausing and relaunching resets that learning, so the account ends up paying the 'inefficient' price repeatedly instead of once.",
      "A better approach is setting a minimum evaluation window before making changes, usually 5–7 days, and judging performance against that window rather than day-to-day swings.",
      "It's also worth separating creative fatigue from budget problems. If cost per result is climbing but frequency is also climbing, the issue is usually the ad creative, not the budget or targeting.",
      "The accounts that scale predictably are usually the ones that change one variable at a time and give it enough time to actually tell you something.",
    ],
  },
  {
    slug: "dashboard-vs-spreadsheet",
    title: "When it's time to move from spreadsheets to a dashboard",
    excerpt:
      "Spreadsheets are fine until three people are editing the same one. Here's how to tell you've outgrown them.",
    date: "2026-04-09",
    category: "Data & Business Analytics",
    content: [
      "Spreadsheets are a genuinely good tool for a genuinely long time. The problem isn't the tool — it's usually the moment more than one person needs to trust the same number at the same time.",
      "A clear sign it's time to move on: someone asks 'which version is correct?' more than once a month. That question means the source of truth has already split into multiple files.",
      "Another sign is that building a report takes longer than acting on it. If a weekly update eats half a day of someone's time, that's half a day not spent on the decision the report was supposed to inform.",
      "A dashboard doesn't have to mean an expensive analytics platform. Often it means connecting your existing tools — ad accounts, CRM, payment processor — into one place that updates itself, with the same numbers everyone already knows how to read.",
      "The goal isn't more data. It's fewer places to look for the same answer.",
    ],
  },
  {
    slug: "social-content-calendar-that-works",
    title: "Building a social content calendar your team will actually follow",
    excerpt:
      "Most content calendars fail in week three. Here's a structure that survives contact with a busy quarter.",
    date: "2026-03-22",
    category: "Social Media",
    content: [
      "The typical content calendar dies not because the ideas were bad, but because it demanded too many net-new decisions every single week.",
      "A calendar that holds up over a quarter usually runs on repeating content pillars — a handful of formats that repeat on a schedule (behind-the-scenes, customer story, product tip, and so on) rather than a blank page every Monday.",
      "Batching production matters more than posting frequency. Shooting or writing a month of content in one sitting produces more consistent quality than trying to create same-day content around a busy operational schedule.",
      "Leave room in the calendar for reactive posts — a trend, a customer comment worth highlighting, a timely announcement — rather than filling every single slot in advance.",
      "The best test of a calendar isn't how it looks in a planning doc. It's whether someone can run it during your busiest week of the quarter without extra help.",
    ],
  },
] as const;

export type BlogPost = (typeof blogPosts)[number];
