"use client";

import { useRef, useState } from "react";

export function useRipple<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [ripples, setRipples] = useState<{ x: number; y: number; size: number; id: number }[]>([]);

  const spawn = (e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const id = Date.now() + Math.random();
    const ripple = { x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size, id };
    setRipples((r) => [...r, ripple]);
    window.setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 700);
  };

  return { ref, ripples, spawn };
}

export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return { ref, onMouseMove, onMouseLeave };
}
