"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioPreview } from "@/lib/content";

export default function PortfolioPreview() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Real projects, real numbers
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/portfolio">
              View full portfolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioPreview.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href="/portfolio"
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-ink-400"
              >
                {/* PLACEHOLDER: replace this gradient tile with a real
                    project screenshot via next/image */}
                <div
                  className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${project.tone}`}
                >
                  <span className="absolute inset-0 bg-grid-trace [background-size:26px_26px] opacity-40" />
                  <span className="relative rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white transition-colors group-hover:text-signal">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-sm text-signal">
                    {project.stat}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
