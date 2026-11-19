"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMinus } from "react-icons/fi";
import { SKILL_GROUPS } from "@/lib/data";
import { SectionHeading, Reveal, Chip, EASE } from "@/components/primitives";
import { cn } from "@/lib/utils";

function CapabilityDiagram({ skills }: { skills: readonly string[] }) {
  return (
    <div className="flex flex-col gap-3">
      {skills.map((s, i) => (
        <div key={s} className="flex items-center gap-4">
          <span className="w-6 font-mono text-[10px] uppercase tracking-wider text-muted">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="w-40 shrink-0 text-sm font-medium text-ink sm:w-48">{s}</span>
          <div className="relative h-px flex-1 overflow-hidden bg-smoke">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.05 }}
              className="absolute inset-0 origin-left bg-ink"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="skills" className="relative bg-white py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeading
          index="02"
          label="Capabilities"
          title={
            <>
              A practical <span className="serif-accent text-ink">toolkit</span>
            </>
          }
        />

        <Reveal>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite">
            Select a capability to see the tools behind it. Most groups are part of my day-to-day
            work; the group marked Familiar is technology I&apos;m still getting to know.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col border-t border-smoke">
          {SKILL_GROUPS.map((g, i) => {
            const isOpen = active === i;
            return (
              <div
                key={g.id}
                className={cn(
                  "border-b border-smoke transition-colors duration-500",
                  isOpen ? "bg-fog/50" : "hover:bg-fog/40"
                )}
              >
                <button
                  onClick={() => setActive(isOpen ? null : i)}
                  data-cursor="hover"
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-6 py-6 text-left sm:gap-10 sm:py-7"
                >
                  <span className="w-10 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted sm:w-14">
                    {g.number}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-2xl font-medium tracking-tight transition-colors duration-500 sm:text-4xl",
                      isOpen ? "text-ink" : "text-ink-soft group-hover:text-ink"
                    )}
                  >
                    {g.name}
                  </span>
                  {g.level === "familiar" && (
                    <Chip className="inline-flex shrink-0 border-smoke bg-paper px-2 py-0.5 text-[9px] uppercase tracking-wider text-muted sm:px-3 sm:py-1 sm:text-[10px]">
                      Familiar
                    </Chip>
                  )}
                  <span className="hidden max-w-xs text-sm leading-snug text-graphite md:block">
                    {g.skills.slice(0, 4).join(" · ")}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-smoke bg-surface text-graphite transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    {isOpen ? <FiMinus size={14} /> : <FiArrowUpRight size={14} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-10 px-6 pb-12 sm:px-14 lg:grid-cols-2 lg:gap-16">
                        <div>
                          <span className="label mb-3 block">
                            {g.level === "familiar" ? "Working familiarity" : "Primary practice"}
                          </span>
                          <p className="max-w-md text-lg leading-relaxed text-ink-soft">
                            {g.description}
                          </p>
                          <div className="mt-8 flex flex-wrap gap-2">
                            {g.skills.map((s) => (
                              <span
                                key={s}
                                className="rounded-full border border-smoke bg-paper px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-2xl border border-smoke bg-surface p-7 shadow-soft sm:p-9">
                          <span className="label mb-6 block">Tools in this group</span>
                          <CapabilityDiagram skills={g.skills} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
