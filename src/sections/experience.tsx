"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import { EXPERIENCE } from "@/lib/data";
import { SectionHeading, Counter, Chip, EASE } from "@/components/primitives";
import { cn } from "@/lib/utils";

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(EXPERIENCE.length - 1, Math.max(0, Math.round(v * (EXPERIENCE.length - 1)))));
  });

  return (
    <section id="experience" className="relative bg-white py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeading
          index="04"
          label="Journey"
          title={
            <>
              The road <span className="serif-accent text-ink">so far</span>
            </>
          }
        />

        <div ref={trackRef} className="relative mx-auto mt-20 max-w-3xl">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-smoke sm:left-4" />
          <motion.div
            className="absolute left-3 top-2 bottom-2 w-px origin-top bg-ink sm:left-4"
            style={{ scaleY: railScale }}
          />

          <div className="flex flex-col gap-4 pl-12 sm:pl-20">
            {EXPERIENCE.map((e, i) => {
              const isActive = active === i;
              return (
                <motion.button
                  key={e.role + e.company}
                  onClick={() => setActive(i)}
                  data-cursor="hover"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className={cn(
                    "group relative w-full rounded-2xl border p-6 text-left transition-all duration-500 sm:p-8",
                    isActive
                      ? "border-smoke bg-surface shadow-soft"
                      : "border-transparent hover:bg-fog/50"
                  )}
                >
                  <span
                    className={cn(
                      "absolute -left-[42px] top-8 h-2 w-2 rounded-full transition-all duration-500 sm:-left-[70px]",
                      isActive ? "bg-accent shadow-[0_0_0_4px_rgba(37,99,235,0.15)]" : "bg-smoke"
                    )}
                  />

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {e.current && (
                      <Chip className="border-accent/20 bg-accent/[0.06] text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Current
                      </Chip>
                    )}
                    <span
                      className={cn(
                        "text-lg font-medium tracking-tight text-ink sm:text-xl",
                        !isActive && "text-ink-soft"
                      )}
                    >
                      {e.role}
                    </span>
                    <span className="serif-accent text-lg text-graphite">— {e.company}</span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="label">{e.period}</span>
                    <span className="label">{e.place}</span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-5 pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
                          <div>
                            <p className="max-w-lg text-[15px] leading-relaxed text-graphite">
                              {e.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {e.tags.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-smoke bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span className="font-sans text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                              <Counter value={e.stat.value} suffix={e.stat.suffix} />
                            </span>
                            <span className="label max-w-20 leading-tight">{e.stat.label}</span>
                            <FiArrowDownRight className="text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
