"use client";

import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openPositions } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default function OpenPositions() {
  return (
    <section className="section-pad border-y border-white/5 bg-ink-500/60">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Open roles</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Current openings
          </h2>
        </div>

        {/* PLACEHOLDER: keep this list current — remove or add roles as they open/close */}
        <div className="mx-auto mt-10 max-w-2xl space-y-4">
          {openPositions.map((job, i) => {
            const mailto = `mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent(
              `Application: ${job.title}`
            )}&body=${encodeURIComponent(
              "Hi Solvenyse team,\n\nI'd like to apply for this role. Please find my resume attached.\n\n"
            )}`;
            return (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass-card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-semibold text-white">{job.title}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-silver-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <Button asChild size="sm" className="w-full sm:w-auto">
                  <a href={mailto}>Apply Now</a>
                </Button>
              </motion.div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-white/15 p-6 text-center">
          <p className="text-sm text-silver-400">
            Don&apos;t see a role that fits? We&apos;re always open to hearing from
            good people.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <a
              href={`mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent(
                "General application"
              )}`}
            >
              Send us your resume
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
