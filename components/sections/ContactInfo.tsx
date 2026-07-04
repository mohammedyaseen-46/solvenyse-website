import { Mail, Phone, MapPin, Linkedin, Instagram, Twitter, Facebook } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
  { label: "Twitter / X", href: siteConfig.social.twitter, icon: Twitter },
  { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
];

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6 sm:p-8">
        {/* PLACEHOLDER: confirm/replace details in lib/site-config.ts */}
        <ul className="space-y-5">
          <li className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
            <div>
              <p className="text-sm font-medium text-white">Email</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-sm text-silver-400 hover:text-white"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
            <div>
              <p className="text-sm font-medium text-white">Phone</p>
              <a
                href={siteConfig.contact.phoneHref}
                className="text-sm text-silver-400 hover:text-white"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
            <div>
              <p className="text-sm font-medium text-white">Location</p>
              <p className="text-sm text-silver-400">{siteConfig.contact.address}</p>
            </div>
          </li>
        </ul>

        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors hover:border-signal/50 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {/* PLACEHOLDER: swap the query in lib/site-config.ts (mapEmbedSrc) for your real address */}
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <iframe
          src={siteConfig.contact.mapEmbedSrc}
          title="Solvenyse Technologies location"
          width="100%"
          height="260"
          style={{ border: 0, filter: "grayscale(0.3) invert(0.92) contrast(0.9)" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
