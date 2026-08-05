const WORDS = [
  "Design",
  "Engineering",
  "AI",
  "Motion",
  "Typography",
  "Performance",
  "Craft",
] as const;

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex items-center" aria-hidden={hidden}>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center pr-10 sm:pr-16">
          <span className="serif-accent whitespace-nowrap text-3xl text-paper sm:text-5xl">{w}</span>
          <span className="ml-10 h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:ml-16" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-hidden className="relative overflow-hidden border-y border-smoke bg-ink py-6 sm:py-8">
      <div className="mask-fade-x flex w-max animate-marquee will-change-transform">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
