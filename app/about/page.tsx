import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import StorySection from "@/components/sections/StorySection";
import CoreValues from "@/components/sections/CoreValues";
import TeamGrid from "@/components/sections/TeamGrid";
import Timeline from "@/components/sections/Timeline";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Solvenyse Technologies and learn about our mission, values, and how we work with clients.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Solvenyse"
        title="One team, four disciplines, zero handoffs"
        description="We started Solvenyse because businesses shouldn't need four separate vendors just to build, market, and understand their product."
      />

      <div className="container -mt-6 mb-4">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10">
          <Image
            src="/images/banner.jpg"
            alt="Solvenyse Technologies — Solutions that drive future"
            width={1600}
            height={640}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      </div>

      <StorySection />
      <CoreValues />
      <TeamGrid />
      <Timeline />
      <CtaBanner />
    </>
  );
}
