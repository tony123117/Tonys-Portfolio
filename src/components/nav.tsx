"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NAV_LINKS, PROFILE } from "@/lib/data";
import { useLenis } from "@/components/providers";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/primitives";

export function Nav() {
  const { scrollTo } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("about");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[800] transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-night shadow-soft"
            : "border-b border-transparent bg-night/85 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
          <button
            onClick={() => go("about")}
            data-cursor="hover"
            className="flex items-baseline gap-2"
          >
            <span className="font-sans text-[17px] font-medium tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-night-muted/70 sm:inline">
              {PROFILE.role.split("&")[0].trim()}
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                data-cursor="hover"
                className={cn(
                  "group relative text-[14px] font-medium transition-colors duration-300",
                  active === link.id ? "text-accent-bright" : "text-night-muted hover:text-white"
                )}
              >
                <span className="mr-1.5 align-middle font-mono text-[9px] uppercase tracking-widest text-night-muted/50">
                  {link.index}
                </span>
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px transition-all duration-300",
                    active === link.id ? "w-full bg-accent-bright" : "w-0 bg-white/50 group-hover:w-full"
                  )}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="hover"
              className="hidden rounded-full border border-white/25 px-4 py-2 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-night sm:block"
            >
              Contact
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              data-cursor="hover"
              aria-label="Menu"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 md:hidden"
            >
              <span className="relative flex h-3 w-4 flex-col justify-between">
                <span className={cn("h-px w-full bg-white transition-all duration-300", open && "translate-y-[5.5px] rotate-45")} />
                <span className={cn("h-px w-full bg-white transition-all duration-300", open && "opacity-0")} />
                <span className={cn("h-px w-full bg-white transition-all duration-300", open && "-translate-y-[5.5px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[790] flex flex-col items-center justify-center gap-2 bg-night md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.id}
                onClick={() => go(link.id)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 + i * 0.05, duration: 0.5, ease: EASE }}
                className="flex items-baseline gap-4 py-2 font-sans text-4xl font-medium tracking-tight text-white"
              >
                <span className="font-mono text-xs text-night-muted">{link.index}</span>
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
