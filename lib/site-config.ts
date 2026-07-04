/**
 * SITE CONFIG
 * -----------
 * Single source of truth for editable brand data: nav links, contact
 * details, social handles, and the WhatsApp/call number used by the
 * floating action button. Update this file when real details are ready —
 * everything below is placeholder in an obviously-fake format.
 */

export const siteConfig = {
  name: "Solvenyse Technologies",
  shortName: "Solvenyse",
  tagline: "Solutions that drive future.",
  description:
    "Solvenyse Technologies builds web & app products, runs performance ad campaigns, and turns data into decisions for growing businesses.",
  url: "https://www.solvenyse.com", // PLACEHOLDER: replace with real production domain once live

  founder: {
    name: "S. Mohammed Yaaseen",
    role: "Founder & CEO",
  },

  contact: {
    email: "solvenysetechnologies@gmail.com",
    salesEmail: "solvenysetechnologies@gmail.com",
    careersEmail: "solvenysetechnologies@gmail.com",
    phoneDisplay: "+91 94440 82253",
    phoneHref: "tel:+919444082253",
    whatsappNumber: "919444082253", // digits only, no + or spaces, for wa.me links
    // PLACEHOLDER: no office address was provided — this defaults to the
    // city only. Replace with your real street address before launch.
    address: "Madurai, Tamil Nadu, India",
    // Functional embed for the placeholder city above (query-based, no API
    // key needed). Swap the q= value for your real address once you have one.
    mapEmbedSrc:
      "https://www.google.com/maps?q=Madurai,Tamil+Nadu,India&output=embed",
  },

  social: {
    instagram: "https://instagram.com/solvenyse_technologies",
    // PLACEHOLDER: add these once the accounts exist
    linkedin: "https://linkedin.com/company/solvenyse",
    twitter: "https://x.com/solvenyse",
    facebook: "https://facebook.com/solvenyse",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  footerLinks: {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Insights", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Web & App Development", href: "/services#web-app-development" },
      { label: "Meta Ads", href: "/services#meta-ads" },
      { label: "Data & Business Analytics", href: "/services#data-analytics" },
      { label: "Social Media Administration", href: "/services#social-media" },
    ],
  },

  stats: {
    // PLACEHOLDER: editable trust-badge numbers shown on the homepage
    yearsExperience: "8+",
    projectsDelivered: "180+",
    clientSatisfaction: "98%",
    supportAvailability: "24/7",
  },
} as const;

export type NavLink = (typeof siteConfig.nav)[number];
