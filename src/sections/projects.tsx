"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { PROJECTS } from "@/lib/data";
import { DeviceMockup } from "@/components/device-mockup";
import { SectionHeading, Reveal, Stagger, StaggerItem, Counter, Chip } from "@/components/primitives";
import { cn } from "@/lib/utils";

const VARIANT_FOR_PROJECT: Record<string, "dashboard" | "editor" | "menu" | "shop" | "wallet"> = {
  inkverse: "editor",
  "vtu-wallet": "wallet",
  "school-sites": "dashboard",
  restaurant: "menu",
  farm: "shop",
};

export function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.7", "end 0.4"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="projects" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Progress rail */}
        <div ref={railRef} className="mb-4 h-px w-full bg-smoke">
          <motion.div className="h-px w-full origin-left bg-ink" style={{ scaleX: railScale }} />
        </div>

        <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="03"
            label="Work"
            title={
              <>
                Selected <span className="serif-accent text-ink">works</span>
              </>
            }
          />
          <Reveal delay={0.2}>
            <a
              data-cursor="hover"
              className="group flex items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-ink"
            >
              <span className="link-underline">More on GitHub</span>
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <div
                key={p.id}
                className="rounded-3xl border border-smoke bg-surface px-5 py-10 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:px-10 sm:py-14 lg:px-14"
              >
                <Stagger
                  gap={0.08}
                  className={cn(
                    "grid items-center gap-12 lg:grid-cols-12 lg:gap-14",
                    flip && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  {/* Device scene */}
                  <StaggerItem className="lg:col-span-6">
                    <Reveal>
                      <div className="group relative flex items-center justify-center py-6 sm:py-8">
                        <div className="relative transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          <DeviceMockup device={p.device} variant={VARIANT_FOR_PROJECT[p.id]} />
                        </div>
                      </div>
                    </Reveal>
                  </StaggerItem>

                  {/* Text scene */}
                  <div className="lg:col-span-6">
                    <StaggerItem>
                      <div className="flex flex-wrap items-center gap-3">
                        <Chip>{p.category}</Chip>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          {p.year}
                        </span>
                      </div>
                    </StaggerItem>
                    <StaggerItem>
                      <h3 className="mt-5 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                        {p.name}
                      </h3>
                      <p className="serif-accent mt-1 text-xl text-graphite">{p.tagline}</p>
                    </StaggerItem>
                    <StaggerItem>
                      <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-graphite">
                        {p.description}
                      </p>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="mt-8 grid grid-cols-3 gap-6 border-y border-smoke py-6">
                        {p.stats.map((s) => (
                          <div key={s.label}>
                            <span className="font-sans text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                              <Counter value={s.value} suffix={s.suffix} />
                            </span>
                            <span className="mt-1 block text-[11px] uppercase tracking-wider text-muted">
                              {s.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <ul className="mt-6 flex flex-col gap-2.5">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3 text-sm text-ink-soft">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                              <FiCheck size={9} strokeWidth={3} />
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="mt-7 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-smoke bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </StaggerItem>
                  </div>
                </Stagger>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
