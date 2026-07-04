import { Coffee, Rocket, Users } from "lucide-react";

const points = [
  {
    icon: Rocket,
    title: "Real ownership",
    description: "You'll ship work that clients see within weeks, not quarters.",
  },
  {
    icon: Users,
    title: "Small, senior team",
    description: "No layers of management between you and the decisions that matter.",
  },
  {
    icon: Coffee,
    title: "Flexible, remote-friendly",
    description: "We care about output — work from wherever you're most effective.",
  },
];

export default function CultureSection() {
  return (
    <section className="section-pad !pt-0">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <p className="eyebrow">Why work with us</p>
            {/* PLACEHOLDER: refine this culture blurb */}
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Small team, real ownership, no bureaucracy
            </h2>
            <p className="mt-4 text-silver-400">
              We're a small, senior-heavy team that would rather hire two
              people who genuinely care than ten who don't. If that sounds
              like your kind of place, take a look below.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {points.map((p) => (
              <div key={p.title} className="glass-card p-5">
                <p.icon className="h-5 w-5 text-signal" />
                <h3 className="mt-3 text-sm font-semibold text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm text-silver-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
