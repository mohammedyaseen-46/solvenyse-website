"use client";

import { clientLogos } from "@/lib/content";

export default function ClientLogos() {
  const loop = [...clientLogos, ...clientLogos];

  return (
    <div className="border-y border-white/5 bg-ink-500/40 py-8">
      <div className="container">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-silver-600">
          Trusted by teams at
        </p>
      </div>

      {/* PLACEHOLDER: swap each span for a real client logo image (next/image, grayscale via CSS filter) */}
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 group-hover:[animation-play-state:paused]">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center whitespace-nowrap font-display text-xl font-medium text-silver-600 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:text-white hover:grayscale-0"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
