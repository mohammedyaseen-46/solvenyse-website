"use client";

import { motion } from "framer-motion";
import { teamMembers } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TeamGrid() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">The team</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            The people behind the work
          </h2>
        </div>

        {/* PLACEHOLDER: swap initials avatars for real team photos, and edit names/roles in lib/content.ts */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="glass-card p-6 text-center"
            >
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-900 font-display text-xl font-semibold text-white">
                {initials(member.name)}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-silver-500">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
