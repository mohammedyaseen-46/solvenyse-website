import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Solvenyse Technologies for a free consultation on web & app development, Meta Ads, analytics, or social media.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project"
        description="Fill out the form or reach us directly — we usually reply within one business day."
      />

      <section className="section-pad !pt-0">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
