"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useInView,
  animate,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic, useRipple } from "@/hooks/use-interactions";
import { useScramble } from "@/hooks/use-scramble";
import { ROLES } from "@/lib/data";

/* Apple-like natural easing */
export const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------- Reveal on scroll ---------------- */

export function Reveal({
  children,
  delay = 0,
  y = 28,
  once = true,
  className,
  duration = 0.9,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delay = 0,
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ---------------- Word-by-word mask reveal ---------------- */

export function WordsReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: "115%", rotate: 4 }}
            animate={{ opacity: 1, y: "0%", rotate: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------------- Letter-by-letter reveal (hero) ---------------- */

export function LettersReveal({
  text,
  delay = 0,
  stagger = 0.035,
  className,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-transform"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.6em", filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: EASE, delay: delay + i * stagger }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------------- Morphing roles ---------------- */

export function TextMorph({ className, interval = 2600 }: { className?: string; interval?: number }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), interval);
    return () => clearInterval(id);
  }, [interval, reduce]);

  return (
    <span className={cn("relative inline-flex items-center", className)}>
      <span className="sr-only">{ROLES.join(", ")}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          className="inline-block"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------------- Animated counter ---------------- */

export function Counter({
  value,
  decimals = 0,
  suffix = "",
  className,
  duration = 1.6,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, mv]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

/* ---------------- Scramble text ---------------- */

export function ScrambleText({
  text,
  as: Tag = "span",
  className,
  hover = false,
}: {
  text: string;
  as?: "span" | "h3" | "div" | "p";
  className?: string;
  hover?: boolean;
}) {
  const { ref, text: display, scrambleTo } = useScramble(550);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (ready) scrambleTo(text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, text]);

  return (
    <Tag
      ref={ref as never}
      className={className}
      onMouseEnter={hover ? () => scrambleTo(text) : undefined}
    >
      {display || text}
    </Tag>
  );
}

/* ---------------- Magnetic + ripple button ---------------- */

export function MagneticButton({
  children,
  className,
  onClick,
  strength = 0.25,
  type = "button",
}: {
  children: ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  strength?: number;
  type?: "button" | "submit";
}) {
  const { ref, ripples, spawn } = useRipple<HTMLButtonElement>();
  const magnetic = useMagnetic<HTMLButtonElement>(strength);
  const reduce = useReducedMotion();

  return (
    <button
      ref={(el) => {
        ref.current = el;
        magnetic.ref.current = el;
      }}
      type={type}
      data-cursor="hover"
      onMouseMove={reduce ? undefined : magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      onClick={(e) => {
        spawn(e);
        onClick?.(e);
      }}
      className={cn(
        "group relative isolate overflow-hidden rounded-full transition-colors duration-300 will-change-transform",
        className
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute z-0 rounded-full bg-accent/15"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-accent/10"
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </span>
      ))}
    </button>
  );
}

/* ---------------- Subtle tilt ---------------- */

export function Tilt({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 2 * max);
    rotateY.set(px * 2 * max);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="perspective-[1200px]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn("relative will-change-transform", className)}
        style={{ rotateX, rotateY }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ---------------- Editorial section heading ---------------- */

export function SectionHeading({
  index,
  label,
  title,
  className,
  align = "left",
}: {
  index: string;
  label: string;
  title: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <Reveal y={16}>
        <div
          className={cn(
            "flex items-center gap-4 label",
            align === "center" && "justify-center"
          )}
        >
          <span>{index}</span>
          <span className="h-px w-10 bg-smoke" />
          <span>{label}</span>
        </div>
      </Reveal>
      <h2 className="mt-6 font-sans text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-balance">
        {typeof title === "string" ? <WordsReveal text={title} /> : title}
      </h2>
    </div>
  );
}

/* ---------------- Chip / tag ---------------- */

export function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-smoke bg-paper px-3 py-1 text-[13px] text-ink-soft",
        className
      )}
    >
      {children}
    </span>
  );
}

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("label", className)}>{children}</span>;
}
