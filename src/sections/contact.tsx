"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FiSend, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE, SOCIALS } from "@/lib/data";
import { Portrait } from "@/components/portrait";
import { SectionHeading, Reveal, MagneticButton, EASE } from "@/components/primitives";
import { cn } from "@/lib/utils";

function XIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 4l16 16M20 4L4 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  GitHub: <FiGithub size={15} />,
  LinkedIn: <FiLinkedin size={15} />,
  X: <XIcon />,
  Email: <FiArrowUpRight size={15} />,
};

export function Contact() {
  const [state, setState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onsubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${state.name}\nEmail: ${state.email}\n\n${state.message}`;
    window.location.href = `mailto:${PROFILE.email}?subject=Project inquiry from ${encodeURIComponent(state.name || "your site")}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass =
    "w-full border-b border-smoke bg-transparent py-3 text-base text-ink placeholder:text-muted outline-none transition-colors focus:border-accent";

  return (
    <section id="contact" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeading
          index="05"
          label="Contact"
          title={
            <>
              Let&apos;s build something <span className="serif-accent text-ink">useful</span>
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-20">
          {/* Portrait + socials */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="max-w-[420px]">
                  <Portrait />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-sm text-lg leading-relaxed text-ink-soft">
                  Have a project, a role or an idea you&apos;d like to{" "}
                  <span className="serif-accent text-ink">talk through?</span> Send a note — I&apos;ll
                  get back to you as soon as I can.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <ul className="mt-8 flex flex-col">
                  {SOCIALS.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        data-cursor="hover"
                        target={s.url.startsWith("mailto") ? undefined : "_blank"}
                        rel="noreferrer"
                        className="group flex items-center justify-between border-b border-smoke py-4 transition-colors hover:bg-surface"
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-ink">
                          <span className="text-mist transition-colors group-hover:text-accent">
                            {SOCIAL_ICONS[s.label]}
                          </span>
                          {s.label}
                        </span>
                        <span className="flex items-center gap-2 text-sm text-graphite">
                          {s.handle}
                          <FiArrowUpRight className="text-mist transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <form onSubmit={onsubmit} className="flex flex-col gap-10" noValidate>
                <div className="grid gap-10 sm:grid-cols-2">
                  <label className="flex flex-col gap-1">
                    <span className="label mb-2">Your name</span>
                    <input
                      required
                      value={state.name}
                      onChange={(e) => setState({ ...state, name: e.target.value })}
                      placeholder="Ada Lovelace"
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="label mb-2">Your email</span>
                    <input
                      required
                      type="email"
                      value={state.email}
                      onChange={(e) => setState({ ...state, email: e.target.value })}
                      placeholder="ada@example.com"
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="label mb-2">The idea</span>
                  <textarea
                    required
                    rows={5}
                    value={state.message}
                    onChange={(e) => setState({ ...state, message: e.target.value })}
                    placeholder="Tell me about what you're building…"
                    className={cn(inputClass, "resize-none")}
                  />
                </label>

                <div className="flex flex-wrap items-center gap-5">
                  <MagneticButton
                    type="submit"
                    className={cn(
                      "px-8 py-4 text-sm font-medium shadow-soft transition-all duration-300",
                      sent
                        ? "bg-accent text-white"
                        : "bg-ink text-white hover:bg-accent hover:shadow-lift"
                    )}
                  >
                    {sent ? "Sent — check your mail app" : "Send message"}
                    <FiSend size={14} />
                  </MagneticButton>
                  <span className="label">Or email {PROFILE.email}</span>
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
          className="mt-28 flex flex-col gap-6 border-t border-smoke pt-8 sm:mt-36 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="serif-accent text-3xl text-ink sm:text-4xl">{PROFILE.name}</p>
            <p className="label mt-2">{PROFILE.role.replace(" & ", " · ")}</p>
          </div>
          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                data-cursor="hover"
                aria-label={s.label}
                target={s.url.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-smoke bg-surface text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
              >
                {SOCIAL_ICONS[s.label]}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <a href="#home" data-cursor="hover" className="label transition-colors hover:text-ink">
              Back to top ↑
            </a>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              © {new Date().getFullYear()} — Designed & built by hand
            </span>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
