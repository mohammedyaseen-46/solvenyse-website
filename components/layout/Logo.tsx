import Image from "next/image";
import Link from "next/link";

export default function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <Link
      href="/"
      aria-label="Solvenys Technologies home"
      className="group flex items-center gap-2.5"
    >
      <Image
        src="/images/logo-mark.png"
        alt="Solvenys Technologies"
        width={44}
        height={44}
        priority
        className="h-10 w-10 shrink-0 rounded-full"
      />
      <span
        className={`font-display text-lg font-semibold tracking-tight ${
          variant === "light" ? "text-white" : "text-ink-600"
        }`}
      >
        Solvenys
        <span className="text-signal">.</span>
      </span>
    </Link>
  );
}
