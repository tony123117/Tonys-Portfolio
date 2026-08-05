"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";

type LenisContextValue = {
  lenis: Lenis | null;
  scrollTo: (target: string | number, opts?: { offset?: number; duration?: number }) => void;
};

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
});

export const useLenis = () => useContext(LenisContext);

export function Providers({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [reducedMotion] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    setLenis(lenis);

    let rafId = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number, opts?: { offset?: number; duration?: number }) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target as never, {
          offset: opts?.offset ?? 0,
          duration: opts?.duration ?? 1.4,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  return (
    <LenisContext.Provider value={{ lenis, scrollTo }}>
      <LenisBridge stop={stop} start={start} reducedMotion={reducedMotion} />
      {children}
    </LenisContext.Provider>
  );
}

function LenisBridge({ stop, start }: { stop: () => void; start: () => void; reducedMotion: boolean }) {
  useEffect(() => {
    const handleStop = () => stop();
    const handleStart = () => start();
    window.addEventListener("lenis-stop", handleStop);
    window.addEventListener("lenis-start", handleStart);
    return () => {
      window.removeEventListener("lenis-stop", handleStop);
      window.removeEventListener("lenis-start", handleStart);
    };
  }, [stop, start]);
  return null;
}
