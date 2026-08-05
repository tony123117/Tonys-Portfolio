"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { PROFILE } from "@/lib/data";
import { Portrait } from "@/components/portrait";
import {
  MagneticButton,
  LettersReveal,
  TextMorph,
  EASE,
} from "@/components/primitives";
import { useLenis } from "@/components/providers";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollTo } = useLenis();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-32 sm:pt-36"
    >
      <div className="light-wash pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Text column */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="label">{PROFILE.availability}</span>
          </motion.div>

          <h1 className="font-sans text-[clamp(3.2rem,11vw,9rem)] font-medium leading-[0.92] tracking-[-0.045em] text-ink">
            <span className="block">
              <LettersReveal text={PROFILE.firstName} delay={0.2} />
            </span>
            <span className="block">
              <LettersReveal text={PROFILE.lastName} delay={0.42} />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-7 flex items-baseline gap-3"
          >
            <span className="serif-accent text-2xl text-graphite sm:text-3xl">
              <TextMorph className="text-ink" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="mt-6 max-w-md text-base leading-relaxed text-graphite sm:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo("#projects")}
              className="bg-ink px-7 py-3.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:bg-night-soft hover:shadow-lift"
            >
              View projects
              <FiArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("#contact")}
              className="border border-ink/25 px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-fog"
            >
              Contact
            </MagneticButton>
            <a
              href={PROFILE.resume}
              data-cursor="hover"
              className="group flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-graphite transition-colors hover:text-ink"
            >
              <span className="link-underline">Download résumé</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Portrait column */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[440px]">
            <Portrait priority />
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.5 }}
              className="absolute -left-1 bottom-6 sm:-left-8 sm:bottom-9"
            >
              <div className="flex items-center gap-2.5 rounded-full border border-smoke bg-surface py-2.5 pl-3 pr-4 shadow-soft">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-xs font-medium tracking-tight text-ink">Building InkVerse</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom meta row */}
      <motion.div
        style={{ opacity: textOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative mx-auto mt-16 flex w-full max-w-[1400px] items-center justify-between border-t border-smoke px-6 py-6 sm:px-10"
      >
        <div className="hidden items-center gap-8 sm:flex">
          <span className="label">{PROFILE.location}</span>
          <span className="label">Est. 2018</span>
        </div>
        <span className="label flex items-center gap-2">
          Scroll
          <motion.span
            animate={reduce ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <FiArrowDown size={12} />
          </motion.span>
        </span>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
          Selected works below
        </span>
      </motion.div>
    </section>
  );
}
