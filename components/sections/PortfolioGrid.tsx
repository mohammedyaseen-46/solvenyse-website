"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { portfolioProjects, type PortfolioCategory } from "@/lib/content";

const filters: ("All" | PortfolioCategory)[] = [
  "All",
  "Web/App",
  "Ads",
  "Analytics",
  "Social Media",
];

export default function PortfolioGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const projects = useMemo(
    () =>
      active === "All"
        ? portfolioProjects
        : portfolioProjects.filter((p) => p.category === active),
    [active]
  );

  return (
    <section className="section-pad !pt-0">
      <div className="container">
        <div
          className="flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter portfolio by service"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === f
                  ? "bg-primary-600 text-white"
                  : "border border-white/10 text-silver-300 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Dialog>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-ink-400">
                  {/* PLACEHOLDER: replace this gradient tile with a real project screenshot */}
                  <div
                    className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${project.tone}`}
                  >
                    <span className="absolute inset-0 bg-grid-trace [background-size:26px_26px] opacity-40" />
                    <Badge className="relative bg-white/10 text-white backdrop-blur-sm">
                      {project.category}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-silver-400">
                      {project.description}
                    </p>
                    <p className="mt-3 font-mono text-sm text-signal">
                      {project.stat}
                    </p>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal hover:underline"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </DialogTrigger>
                  </div>
                </div>

                <DialogContent>
                  <Badge className="mb-3">{project.category}</Badge>
                  <DialogTitle>{project.title}</DialogTitle>
                  <DialogDescription>{project.description}</DialogDescription>
                  <div
                    className={`relative mt-5 flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${project.tone}`}
                  >
                    <span className="absolute inset-0 bg-grid-trace opacity-30 [background-size:22px_22px]" />
                  </div>
                  <p className="mt-5 font-mono text-sm text-signal">
                    Result: {project.stat}
                  </p>
                  {/* PLACEHOLDER: expand with a full case study — challenge, approach, outcome */}
                  <p className="mt-4 text-sm text-silver-400">
                    Full case study write-up coming soon. In the meantime,
                    reach out and we&apos;ll walk you through this project directly.
                  </p>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {projects.length === 0 && (
          <p className="mt-12 text-center text-silver-500">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
