import { companyStory } from "@/lib/content";

export default function StorySection() {
  return (
    <section className="section-pad !pt-0">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="glass-card p-8">
            {/* PLACEHOLDER: refine this story copy once you're ready */}
            <p className="eyebrow">Our story</p>
            <p className="mt-4 text-silver-300 leading-relaxed">{companyStory.story}</p>
          </div>
          <div className="grid gap-6">
            <div className="glass-card p-6">
              <p className="eyebrow">Mission</p>
              <p className="mt-3 text-silver-300 leading-relaxed">{companyStory.mission}</p>
            </div>
            <div className="glass-card p-6">
              <p className="eyebrow">Vision</p>
              <p className="mt-3 text-silver-300 leading-relaxed">{companyStory.vision}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
