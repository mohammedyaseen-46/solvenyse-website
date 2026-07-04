import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ServiceDetail from "@/components/sections/ServiceDetail";
import CtaBanner from "@/components/sections/CtaBanner";
import { fullServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Web & App Development, Meta Ads, Analytics, Social Media",
  description:
    "Explore Solvenyse Technologies' core services: web & app development, Meta Ads management, data & business analytics, and social media administration.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything a growing business needs, under one team"
        description="Work with us on one service or all four — every engagement is scoped around a result, not a list of deliverables."
      />

      <section className="section-pad !pt-0">
        <div className="container divide-y divide-white/10">
          {fullServices.map((service, i) => (
            <ServiceDetail key={service.slug} service={service} reversed={i % 2 === 1} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
