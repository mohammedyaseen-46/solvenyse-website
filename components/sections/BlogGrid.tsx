"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/content";

const tones = [
  "from-primary-800 via-primary-950 to-ink-950",
  "from-primary-700 via-ink-500 to-ink-950",
  "from-primary-900 via-primary-950 to-black",
  "from-primary-800 via-ink-400 to-ink-950",
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogGrid() {
  return (
    <section className="section-pad !pt-0">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-ink-400"
              >
                {/* PLACEHOLDER: swap for a real featured image via next/image */}
                <div
                  className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${tones[i % tones.length]}`}
                >
                  <span className="absolute inset-0 bg-grid-trace [background-size:26px_26px] opacity-40" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-silver-500">
                    <span className="font-mono text-signal">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-white transition-colors group-hover:text-signal">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-silver-400">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
