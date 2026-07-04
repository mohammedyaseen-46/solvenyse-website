"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";

export default function ServicesOverview() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Four disciplines, one accountable team
          </h2>
          <p className="mt-4 text-silver-400">
            Pick one service or run all four together — either way, the same
            team stays close to your goals.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className="group glass-card flex h-full flex-col p-6 transition-colors hover:border-signal/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600/15 text-signal">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-silver-400">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-signal opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
