"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaBanner() {
  return (
    <section className="section-pad !pb-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary-800 via-primary-950 to-ink-950 px-6 py-16 text-center sm:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-signal/20 blur-3xl"
          />
          <p className="eyebrow justify-center">Let&apos;s talk</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your business with us?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-silver-300">
            Tell us where things stand today and where you want them to be —
            we&apos;ll map out how to get there in a free 30-minute call.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
