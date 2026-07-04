import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import TestimonialsCarousel from "@/components/sections/TestimonialsCarousel";
import ClientLogos from "@/components/sections/ClientLogos";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Web & App Development, Meta Ads & Analytics Agency",
  description:
    "Solvenyse Technologies builds web & app products, runs Meta ad campaigns, and turns your data into decisions. Get a free consultation today.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <PortfolioPreview />
      <TestimonialsCarousel />
      <ClientLogos />
      <CtaBanner />
    </>
  );
}
