import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import BlogGrid from "@/components/sections/BlogGrid";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical notes on web & app development, Meta Ads, business analytics, and social media from the Solvenyse team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from the work"
        description="Short, practical write-ups from the projects we're actually running — no filler."
      />
      <BlogGrid />
      <CtaBanner />
    </>
  );
}
