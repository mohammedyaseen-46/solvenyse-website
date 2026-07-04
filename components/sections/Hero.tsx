"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SignalGraph from "./SignalGraph";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
      >
        <SignalGraph className="h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink-600/40 to-ink-600"
      />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-glow-sm" />
            Web · Ads · Analytics · Social
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] sm:text-6xl">
            Software and marketing that actually{" "}
            <span className="bg-gradient-to-r from-primary-300 via-signal to-primary-500 bg-clip-text text-transparent">
              move the numbers
            </span>
            .
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base text-silver-300 sm:text-lg">
            Solvenyse Technologies builds web & app products, runs performance ad
            campaigns, and turns your data into decisions — under one roof, without
            the agency runaround.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/portfolio">
                View Our Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
