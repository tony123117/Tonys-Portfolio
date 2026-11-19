"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/primitives";
import { PROFILE } from "@/lib/data";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const reduce = useReducedMotion();

  useEffect(() => {
    const duration = reduce ? 500 : 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setPhase("exiting");
          onDone();
          setTimeout(() => setPhase("done"), reduce ? 200 : 850);
        }, 150);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, onDone]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col justify-between bg-paper px-6 py-8 sm:px-10"
          exit={
            reduce
              ? { opacity: 0 }
              : { y: "-100%", transition: { duration: 0.85, ease: EASE } }
          }
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite">
              Portfolio · {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-10">
            <div className="overflow-hidden">
              <motion.h1
                className="font-sans text-[clamp(2.5rem,8vw,5rem)] font-medium leading-none tracking-[-0.03em] text-ink"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: EASE }}
              >
                {PROFILE.name}
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.p
                className="serif-accent text-xl text-graphite sm:text-2xl"
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
              >
                building practical software
              </motion.p>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <motion.span
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Loading
            </motion.span>
            <div className="flex w-full max-w-xs items-center gap-4">
              <div className="relative h-px flex-1 bg-smoke">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-ink">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
