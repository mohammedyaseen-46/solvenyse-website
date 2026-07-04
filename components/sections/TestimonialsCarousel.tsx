"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export default function TestimonialsCarousel() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="section-pad overflow-hidden">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Client feedback</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            What it&apos;s like to work with us
          </h2>
        </div>
      </div>

      <div className="group relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              className="glass-card flex w-[340px] shrink-0 flex-col p-6 sm:w-[400px]"
            >
              <Quote className="h-6 w-6 text-signal/70" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver-300">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600/20 font-mono text-xs font-semibold text-signal">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-white">
                    {t.name}
                  </span>
                  <span className="block text-xs text-silver-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
