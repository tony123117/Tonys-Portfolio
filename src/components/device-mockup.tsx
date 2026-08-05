"use client";

import { MockUI } from "./mock-ui";
import { Tilt } from "@/components/primitives";

function ScreenGlare() {
  return (
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-60" />
  );
}

export function LaptopMockup({
  variant,
  className,
}: {
  variant: Parameters<typeof MockUI>[0]["variant"];
  className?: string;
}) {
  return (
    <Tilt max={5} className={className}>
      <div className="perspective-[1600px]">
        <div className="relative preserve-3d">
          <div className="relative overflow-hidden rounded-t-2xl border border-smoke bg-white shadow-lift">
            <div className="relative aspect-[16/10] overflow-hidden bg-white">
              <MockUI variant={variant} />
              <ScreenGlare />
            </div>
            <div className="flex items-center gap-1.5 border-t border-smoke/70 px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-smoke" />
              <span className="ml-1 h-1.5 w-24 rounded-full bg-smoke/70" />
              <span className="ml-auto h-1.5 w-10 rounded-full bg-smoke/70" />
            </div>
          </div>
          <div
            className="absolute left-1/2 top-full h-3 w-[102%] rounded-b-[3px] bg-gradient-to-b from-smoke to-smoke/60"
            style={{ transform: "perspective(800px) rotateX(-14deg) translateX(-50%)" }}
          />
          <div className="absolute -bottom-4 left-[10%] right-[10%] h-4 rounded-full bg-ink/10 blur-md" />
        </div>
      </div>
    </Tilt>
  );
}

export function PhoneMockup({
  variant,
  className,
}: {
  variant: Parameters<typeof MockUI>[0]["variant"];
  className?: string;
}) {
  return (
    <Tilt max={8} className={className}>
      <div className="relative">
        <div className="relative w-[250px] rounded-[2.4rem] border border-ink/15 bg-ink p-2 shadow-lift sm:w-[270px]">
          <div className="absolute -right-[2px] top-20 h-12 w-[3px] rounded-r bg-ink/20" />
          <div className="absolute -right-[2px] top-36 h-16 w-[3px] rounded-r bg-ink/20" />
          <div className="absolute -left-[2px] top-24 h-10 w-[3px] rounded-l bg-ink/10" />
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.8rem] bg-white">
            <MockUI variant={variant} />
            <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <ScreenGlare />
          </div>
          <div className="absolute bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/25" />
        </div>
        <div className="absolute -bottom-5 left-1/2 h-5 w-3/4 -translate-x-1/2 rounded-full bg-ink/10 blur-md" />
      </div>
    </Tilt>
  );
}

export function DeviceMockup({
  device,
  variant,
  className,
}: {
  device: "laptop" | "phone";
  variant: Parameters<typeof MockUI>[0]["variant"];
  className?: string;
}) {
  return device === "laptop" ? (
    <LaptopMockup variant={variant} className={className} />
  ) : (
    <PhoneMockup variant={variant} className={className} />
  );
}
