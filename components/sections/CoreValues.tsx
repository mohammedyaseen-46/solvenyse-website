"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { coreValues } from "@/lib/content";

export default function CoreValues() {
  return (
    <section className="section-pad border-y border-white/5 bg-ink-500/60">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">What we value</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            How we work, in practice
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="glass-card p-6"
            >
              <Sparkles className="h-5 w-5 text-signal" />
              <h3 className="mt-4 text-base font-semibold text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-400">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
