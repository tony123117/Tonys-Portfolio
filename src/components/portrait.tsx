"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PROFILE } from "@/lib/data";

/**
 * Editorial portrait. An arch-masked image that breathes, drifts and
 * gently responds to the cursor. When no photograph exists, a refined
 * placeholder is drawn instead — so it never looks broken.
 */
export function Portrait({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 50, damping: 20 });
  const py = useSpring(my, { stiffness: 50, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(nx);
    my.set(ny);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className={cn("group relative", className)}
    >
      <motion.div
        style={{ x: px, y: py }}
        animate={reduce ? {} : { scale: [1, 1.012, 1], y: [0, -6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink/10 bg-fog mask-arch">
          {!failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.image}
              alt={`Portrait of ${PROFILE.name}`}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              onError={() => setFailed(true)}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-top will-change-transform transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <Placeholder />
          )}

          {/* natural lighting — soft shadow at the base, no bright wash */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

          {/* arch inner shadow */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -48px 80px -48px rgba(17,17,17,0.32)" }}
          />
        </div>

        {/* soft ground shadow */}
        <div className="mx-auto -mt-3 h-5 w-[70%] rounded-[100%] bg-ink/10 blur-md" />
      </motion.div>
    </div>
  );
}

function Placeholder() {
  return (
    <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-fog to-smoke/60" />
      {/* silhouette suggestion */}
      <div
        className="absolute bottom-[-18%] h-[68%] w-[62%] rounded-[50%] bg-gradient-to-t from-ink/10 via-ink/[0.06] to-transparent"
        style={{ borderRadius: "48% 48% 0 0" }}
      />
      <div
        className="absolute bottom-[26%] h-[34%] w-[34%] rounded-[50%] bg-ink/[0.06]"
        style={{ borderRadius: "50% 50% 48% 48%" }}
      />
      <span className="serif-accent relative mb-10 text-[11vw] text-ink/25">
        {PROFILE.initials}
      </span>
    </div>
  );
}
