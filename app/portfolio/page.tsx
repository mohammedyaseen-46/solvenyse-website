import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Solvenyse Technologies' work across web & app development, Meta Ads, data analytics, and social media management.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected work across all four services"
        description="Filter by service to see the kind of work we do, the results we aim for, and how projects come together."
      />
      <PortfolioGrid />
      <CtaBanner />
    </>
  );
}
