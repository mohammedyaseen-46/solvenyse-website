import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import CultureSection from "@/components/sections/CultureSection";
import OpenPositions from "@/components/sections/OpenPositions";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Solvenyse Technologies. See our current openings across development, marketing, and analytics.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your best work here"
        description="We're a small team doing work that ships fast and matters to real clients. Here's what's open right now."
      />
      <CultureSection />
      <OpenPositions />
      <CtaBanner />
    </>
  );
}
