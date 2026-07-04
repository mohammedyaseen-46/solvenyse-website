"use client";

import { motion } from "framer-motion";
import { milestones } from "@/lib/content";

export default function Timeline() {
  return (
    <section className="section-pad border-t border-white/5">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Milestones</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            How we got here
          </h2>
        </div>

        <div className="relative mx-auto mt-14 max-w-2xl">
          <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-white/10 sm:left-1/2" />
          <ol className="space-y-10">
            {milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="relative flex gap-5 pl-8 sm:pl-0 sm:even:flex-row-reverse sm:text-right sm:even:text-left"
              >
                <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-signal shadow-glow-sm sm:left-1/2 sm:-translate-x-1/2" />
                <div className="sm:w-1/2 sm:px-8">
                  <p className="font-mono text-sm text-signal">{m.year}</p>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-silver-400">{m.description}</p>
                </div>
                <div className="hidden sm:block sm:w-1/2" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
