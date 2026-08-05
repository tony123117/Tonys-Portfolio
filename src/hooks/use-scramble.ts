"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}[]#@%&*";

export function useScramble(duration = 700) {
  const ref = useRef<HTMLElement>(null);
  const [text, setText] = useState("");
  const [active, setActive] = useState(false);
  const rafRef = useRef<number>(0);

  const scrambleTo = (finalText: string) => {
    const el = ref.current;
    if (!el) return;
    setActive(true);
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const reveal = Math.floor(progress * finalText.length);
      let out = "";
      for (let i = 0; i < finalText.length; i++) {
        if (i < reveal) out += finalText[i];
        else if (finalText[i] === " ") out += " ";
        else out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setText(out);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
      else setActive(false);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return { ref, text, active, scrambleTo };
}
