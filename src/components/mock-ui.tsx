"use client";

import { motion } from "framer-motion";

type MockUIProps = {
  variant: "dashboard" | "editor" | "menu" | "shop" | "site" | "wallet";
};

const Block = ({ w = "100%", h = 8, dark = false }: { w?: string; h?: number; dark?: boolean }) => (
  <div className="h-2 rounded-[2px]" style={{ width: w, height: h, background: dark ? "#d8d8d4" : "#ecece8" }} />
);

function Editor() {
  const lines = [92, 78, 100, 62, 88, 70, 54, 96, 66, 84, 74, 90];
  return (
    <div className="flex h-full w-full flex-col p-5">
      <div className="mb-4 flex items-center gap-1.5">
        {["#d9d9d4", "#c9c9c4", "#b8b8b2"].map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
        ))}
        <div className="ml-2 h-3 w-32 rounded-md bg-ink/10" />
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        {lines.map((w, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="w-4 text-right font-mono text-[8px] text-ink/25">{i + 1}</span>
            <Block w={`${w}%`} dark={i % 3 === 0} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <div className="h-6 w-14 rounded-md bg-ink" />
        <div className="h-6 w-14 rounded-md bg-ink/10" />
      </div>
    </div>
  );
}

function Wallet() {
  const txns = [
    { name: "Data Bundle", amt: "-1,500", w: "w-24" },
    { name: "Airtime", amt: "-500", w: "w-16" },
    { name: "Top-up", amt: "+20,000", w: "w-28" },
  ];
  return (
    <div className="flex h-full w-full flex-col gap-3 p-5">
      <motion.div
        className="rounded-2xl bg-ink p-4"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="h-2 w-14 rounded-full bg-white/30" />
        <div className="mt-2 h-7 w-28 rounded-md bg-white/90" />
        <div className="mt-1.5 h-2 w-20 rounded-full bg-white/20" />
      </motion.div>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-xl border border-smoke bg-white p-3">
            <div className="h-5 w-12 rounded-md bg-ink/15" />
            <div className="mt-1.5 h-1.5 w-14 rounded-full bg-smoke" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-2 w-16 rounded-full bg-ink/15" />
        {txns.map((t, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between rounded-lg border border-smoke bg-white px-3 py-2"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <div className={t.w}>
              <div className="h-2 rounded-full bg-smoke" />
            </div>
            <div className="h-2.5 w-12 rounded-md bg-ink/15" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex h-full w-full gap-3 p-4">
      <div className="hidden w-24 shrink-0 flex-col gap-3 rounded-xl bg-white p-3 sm:flex">
        <div className="h-7 w-7 rounded-lg bg-ink" />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-3 rounded-full bg-smoke" style={{ width: `${60 + i * 10}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-ink/15" />
          <div className="h-6 w-16 rounded-lg bg-ink/5" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-xl border border-smoke bg-white p-2.5">
              <div className="h-5 w-10 rounded-md bg-accent/15" />
              <div className="mt-1.5 h-1.5 w-12 rounded-full bg-smoke" />
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-xl border border-smoke bg-white p-3">
          <div className="flex h-full items-end gap-1.5">
            {[45, 70, 30, 85, 55, 95, 65, 40, 78, 60, 88, 50].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t"
                style={{ background: i % 3 === 0 ? "var(--color-ink)" : "var(--color-smoke)", height: `${h}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Menu() {
  const items = [
    { n: "Grilled Citrus Salmon", p: "$24", w: "w-32" },
    { n: "Truffle Mushroom Risotto", p: "$19", w: "w-36" },
    { n: "Charred Pepper Steak", p: "$31", w: "w-28" },
    { n: "Vanilla Bean Panna", p: "$9", w: "w-24" },
  ];
  return (
    <div className="flex h-full w-full flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-4 w-32 rounded-full bg-ink/20" />
          <div className="mt-1 h-2 w-20 rounded-full bg-smoke" />
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-smoke bg-white">
          <div className="h-2 w-2 rounded-full bg-ink" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        {items.map((it, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between rounded-xl border border-smoke bg-white px-3.5 py-3"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-fog" />
              <div className={`h-2.5 rounded-full bg-smoke ${it.w}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-7 rounded-full bg-smoke" />
              <div className="h-3.5 w-8 rounded-md bg-ink" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Shop() {
  return (
    <div className="flex h-full w-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="h-3 w-20 rounded-full bg-ink/20" />
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-5 w-5 rounded-md border border-smoke bg-white" />
          ))}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="flex flex-col overflow-hidden rounded-xl border border-smoke bg-white"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="flex-1 bg-fog" style={{ background: i % 2 === 0 ? "var(--color-fog)" : "var(--color-smoke)" }} />
            <div className="space-y-1.5 p-2">
              <div className="h-1.5 w-4/5 rounded-full bg-smoke" />
              <div className="h-2 w-8 rounded-md bg-ink/15" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Site() {
  return (
    <div className="flex h-full w-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="h-3 w-20 rounded-full bg-ink/20" />
        <div className="hidden items-center gap-2 sm:flex">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-1.5 w-7 rounded-full bg-smoke" />
          ))}
        </div>
        <div className="h-6 w-16 rounded-full bg-ink" />
      </div>

      <div className="grid flex-1 grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col justify-center gap-2">
          <div className="h-1.5 w-12 rounded-full bg-accent/30" />
          <div className="h-4 w-[92%] rounded-md bg-ink/85" />
          <div className="h-4 w-[72%] rounded-md bg-ink/85" />
          <div className="mt-1 h-1.5 w-[80%] rounded-full bg-smoke" />
          <div className="h-1.5 w-[62%] rounded-full bg-smoke" />
          <div className="mt-2 flex gap-1.5">
            <div className="h-5 w-16 rounded-full bg-ink" />
            <div className="h-5 w-14 rounded-full border border-smoke bg-white" />
          </div>
        </div>
        <motion.div
          className="col-span-2 rounded-xl bg-fog"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-full w-full rounded-xl bg-gradient-to-br from-smoke/70 via-fog to-smoke/30" />
        </motion.div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="rounded-lg border border-smoke bg-white p-2.5"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="h-3 w-7 rounded-md bg-ink/15" />
            <div className="mt-1.5 h-1.5 w-10 rounded-full bg-smoke" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const VARIANTS = {
  dashboard: Dashboard,
  editor: Editor,
  menu: Menu,
  shop: Shop,
  site: Site,
  wallet: Wallet,
} as const;

export function MockUI({ variant }: MockUIProps) {
  const Cmp = VARIANTS[variant];
  return <Cmp />;
}
