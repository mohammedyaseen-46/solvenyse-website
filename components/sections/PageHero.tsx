export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-trace opacity-[0.06] [background-size:40px_40px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60%] -translate-x-1/2 rounded-full bg-primary-800/25 blur-3xl"
      />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{title}</h1>
          {description && (
            <p className="mx-auto mt-5 max-w-xl text-silver-400">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
