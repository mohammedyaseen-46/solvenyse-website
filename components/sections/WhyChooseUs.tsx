"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const badges = [
  { label: "Years of experience", value: siteConfig.stats.yearsExperience },
  { label: "Projects delivered", value: siteConfig.stats.projectsDelivered },
  { label: "Client satisfaction", value: siteConfig.stats.clientSatisfaction },
  { label: "Support availability", value: siteConfig.stats.supportAvailability },
];

export default function WhyChooseUs() {
  return (
    <section className="relative section-pad border-y border-white/5 bg-ink-500/60">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            {/* PLACEHOLDER: refine this positioning copy */}
            <p className="eyebrow">Why choose Solvenyse</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Built for teams who need results, not just deliverables.
            </h2>
            <p className="mt-4 text-silver-400">
              We keep teams small, communication direct, and every engagement
              tied to a number you actually care about.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="glass-card px-4 py-6 text-center"
              >
                <p className="font-mono text-2xl font-semibold text-white sm:text-3xl">
                  {badge.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wide text-silver-500">
                  {badge.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
