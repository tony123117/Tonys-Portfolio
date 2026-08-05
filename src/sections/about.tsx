"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { MILESTONES, COUNTERS, PROFILE } from "@/lib/data";
import {
  SectionHeading,
  Reveal,
  Counter,
  Stagger,
  StaggerItem,
  EASE,
} from "@/components/primitives";
import { Portrait } from "@/components/portrait";
import { cn } from "@/lib/utils";

export function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(MILESTONES.length - 1, Math.max(0, Math.round(v * (MILESTONES.length - 1)))));
  });

  return (
    <section id="about" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              A quiet story of <span className="serif-accent text-ink">building</span>
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-20">
          {/* Sticky portrait column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="max-w-[420px]">
                  <Portrait />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 max-w-md">
                  <p className="text-lg leading-relaxed text-ink-soft">
                    I&apos;m <span className="font-medium text-ink">{PROFILE.firstName}</span> — I
                    turn complex problems into{" "}
                    <span className="serif-accent text-ink">quiet, precise products</span> that
                    people trust and remember.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-graphite">
                    My work lives at the intersection of engineering, motion and intelligence —
                    a full-stack developer who cares about the last millisecond and the first
                    impression equally.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Timeline column */}
          <div className="lg:col-span-7">
            <div ref={timelineRef} className="relative">
              <div className="absolute left-0 top-2 bottom-2 w-px bg-smoke" />
              <motion.div
                className="absolute left-0 top-2 bottom-2 w-px origin-top bg-ink"
                style={{ scaleY: railScale }}
              />

              <div className="flex flex-col">
                {MILESTONES.map((m, i) => {
                  const isActive = active === i;
                  return (
                    <motion.button
                      key={m.year}
                      onClick={() => setActive(i)}
                      data-cursor="hover"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className={cn(
                        "group relative border-b border-smoke text-left transition-colors duration-500",
                        isActive ? "bg-surface" : "hover:bg-surface/60"
                      )}
                    >
                      <div className="relative py-6 pl-10 sm:pl-14">
                        <span
                          className={cn(
                            "absolute left-0 top-8 h-[9px] w-[9px] -translate-x-1/2 rounded-full transition-all duration-500",
                            isActive ? "bg-accent shadow-[0_0_0_4px_rgba(37,99,235,0.15)]" : "bg-smoke"
                          )}
                        />

                        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                          <span
                            className={cn(
                              "serif-accent text-2xl transition-colors duration-500 sm:text-3xl",
                              isActive ? "text-ink" : "text-mist"
                            )}
                          >
                            {m.year}
                          </span>
                          <span
                            className={cn(
                              "text-lg font-medium tracking-tight transition-colors duration-500 sm:text-xl",
                              isActive ? "text-ink" : "text-graphite"
                            )}
                          >
                            {m.title}
                          </span>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.5, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <div className="grid gap-4 pt-4 sm:grid-cols-[1fr_auto] sm:items-end">
                                <p className="max-w-lg text-[15px] leading-relaxed text-graphite">
                                  {m.text}
                                </p>
                                <div className="flex shrink-0 flex-col gap-1">
                                  <span className="font-sans text-3xl font-medium tracking-tight text-ink">
                                    <Counter
                                      value={m.stat.value}
                                      decimals={m.stat.value % 1 !== 0 ? 1 : 0}
                                      suffix={m.stat.suffix}
                                    />
                                  </span>
                                  <span className="label">{m.stat.label}</span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Counters — premium paper cards */}
        <Stagger className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" gap={0.1}>
          {COUNTERS.map((c) => (
            <StaggerItem key={c.label} className="rounded-2xl border border-smoke bg-surface shadow-soft">
              <div className="group p-7 transition-all duration-500 hover:shadow-lift sm:p-9">
                <span className="font-sans text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  <Counter value={c.value} suffix={c.suffix} />
                </span>
                <span className="mt-2 flex items-center gap-2">
                  <span className="label">{c.label}</span>
                  <FiArrowUpRight size={12} className="text-mist opacity-0 transition-all duration-300 group-hover:opacity-100" />
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
