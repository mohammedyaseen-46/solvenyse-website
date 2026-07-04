import { Check } from "lucide-react";
import { fullServices } from "@/lib/content";

export default function ServiceDetail({
  service,
  reversed,
}: {
  service: (typeof fullServices)[number];
  reversed?: boolean;
}) {
  const Icon = service.icon;

  return (
    <div
      id={service.slug}
      className="grid scroll-mt-28 gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16"
    >
      <div className={reversed ? "lg:order-2" : ""}>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600/15 text-signal">
          <Icon className="h-6 w-6" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
          {service.title}
        </h2>
        <p className="mt-4 text-silver-400">{service.description}</p>
      </div>

      <div className={reversed ? "lg:order-1" : ""}>
        <div className="glass-card p-6 sm:p-8">
          <p className="eyebrow">What&apos;s included</p>
          <ul className="mt-5 space-y-3.5">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-silver-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
