"use client";

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper">
      {/* soft warm top light */}
      <div className="light-wash absolute inset-0" />
      {/* almost imperceptible vertical drift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 35%, rgba(17,17,17,0.025) 100%)",
        }}
      />
      {/* extremely subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, transparent 55%, rgba(17,17,17,0.035) 100%)",
        }}
      />
      {/* film grain */}
      <div className="grain absolute inset-0 opacity-[0.025] mix-blend-multiply" />
    </div>
  );
}
