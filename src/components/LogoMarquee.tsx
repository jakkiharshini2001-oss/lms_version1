// A subtle logo marquee that scrolls horizontally to act as a "trusted by" strip.
// Uses inline SVG word-marks for crisp rendering and zero network requests.

const logos = [
  "Acme Co",
  "Globex",
  "Initech",
  "Umbrella",
  "Stark Inc",
  "Wayne Ent",
  "Hooli",
  "Soylent",
  "Vandelay",
  "Massive Dyn.",
];

export const LogoMarquee = () => {
  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-6">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-card to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-card to-transparent"
        aria-hidden
      />
      <div className="flex animate-marquee gap-14 whitespace-nowrap">
        {[...logos, ...logos].map((l, i) => (
          <span
            key={`${l}-${i}`}
            className="font-display text-xl font-bold tracking-tight text-muted-foreground/70 sm:text-2xl"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
};
